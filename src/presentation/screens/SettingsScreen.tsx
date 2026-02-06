import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useUserProfileStore } from '../stores/useUserProfileStore';
import { UserProfileRepository } from '@data/repositories/UserProfileRepository';
import { GoalRepository } from '@data/repositories/GoalRepository';
import { DailyEntryRepository } from '@data/repositories/DailyEntryRepository';
import { UpdateGoalsUseCase } from '@domain/useCases/UpdateGoalsUseCase';
import { GoalVersioningService } from '@domain/services/GoalVersioningService';
import { storageService } from '@data/storage/StorageService';
import { getTodayDate, getDateDaysAgo } from '@shared/utils/dateUtils';
import { UserProfile } from '@domain/entities/UserProfile';
import { DailyGoals } from '@domain/entities/DailyGoals';
import { MetricType, ALL_METRICS, METRIC_LABELS } from '@domain/constants/Metrics';
import { PrivacyPolicy } from '../components/PrivacyPolicy';
import { Colors } from '@shared/constants/colors';
import { setOnboardingCompleted, isOnboardingCompleted } from '@shared/utils/onboardingUtils';
import { useAppStore } from '../stores/useAppStore';
import { GetDailyEntryUseCase } from '@domain/useCases/GetDailyEntryUseCase';
import { AddCalorieEntryUseCase } from '@domain/useCases/AddCalorieEntryUseCase';

export function SettingsScreen() {
  const { profile, setProfile } = useUserProfileStore();
  const { setOnboardingCompleted: setCompleted } = useAppStore();
  const [editingGoals, setEditingGoals] = useState(false);
  const [goals, setGoals] = useState<DailyGoals | null>(null);
  const [showPrivacy, setShowPrivacy] = useState(false);

  useEffect(() => {
    loadProfile();
    loadGoals();
  }, []);

  const loadProfile = async () => {
    const userProfileRepo = new UserProfileRepository(storageService);
    const userProfile = await userProfileRepo.getProfile();
    if (userProfile) {
      setProfile(userProfile);
    }
  };

  const loadGoals = async () => {
    const goalRepo = new GoalRepository(storageService);
    const currentGoals = await goalRepo.getCurrentGoals();
    if (currentGoals) {
      setGoals(currentGoals);
    }
  };

  const handleSaveGoals = async () => {
    if (!goals) return;

    try {
      const goalRepo = new GoalRepository(storageService);
      const userProfileRepo = new UserProfileRepository(storageService);
      const dailyEntryRepo = new DailyEntryRepository(storageService);
      const goalVersioningService = new GoalVersioningService(goalRepo);
      const updateGoalsUseCase = new UpdateGoalsUseCase(
        goalRepo,
        userProfileRepo,
        dailyEntryRepo,
        goalVersioningService
      );
      
      const today = getTodayDate();
      await updateGoalsUseCase.execute(goals, today);
      setEditingGoals(false);
      await loadProfile();
      Alert.alert('Success', 'Goals updated successfully');
    } catch (error) {
      Alert.alert('Error', error instanceof Error ? error.message : 'Failed to update goals');
    }
  };

  const handleToggleMetric = async (metric: MetricType) => {
    if (!profile) return;

    const enabledMetrics = profile.enabledMetrics.includes(metric)
      ? profile.enabledMetrics.filter(m => m !== metric)
      : [...profile.enabledMetrics, metric];

    const updatedProfile: UserProfile = {
      ...profile,
      enabledMetrics,
    };

    try {
      const userProfileRepo = new UserProfileRepository(storageService);
      await userProfileRepo.saveProfile(updatedProfile);
      setProfile(updatedProfile);
    } catch (error) {
      Alert.alert('Error', 'Failed to update metrics');
    }
  };

  const handleResetOnboarding = () => {
    Alert.alert(
      'Reset Onboarding',
      'This will clear your onboarding status and show the onboarding screen again on next app launch. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            try {
              await setOnboardingCompleted(storageService, false);
              setCompleted(false);
              Alert.alert('Success', 'Onboarding has been reset. Restart the app to see the onboarding screen.');
            } catch (error) {
              Alert.alert('Error', 'Failed to reset onboarding');
            }
          },
        },
      ]
    );
  };

  const handleResetAllData = () => {
    Alert.alert(
      'Reset All Data',
      'This will delete ALL your data including:\n\n• User profile\n• All daily entries\n• Goals\n• Onboarding status\n\nThis action cannot be undone. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset Everything',
          style: 'destructive',
          onPress: async () => {
            try {
              // Clear all storage
              await storageService.clearAll();
              
              // Reset onboarding status
              await setOnboardingCompleted(storageService, false);
              setCompleted(false);
              
              // Clear local state
              setProfile(null);
              setGoals(null);
              
              Alert.alert(
                'Success', 
                'All data has been reset. The app will restart and show the onboarding screen.',
                [
                  {
                    text: 'OK',
                    onPress: () => {
                      // Force app restart by reloading
                      // Note: In a real app, you might want to use a navigation reset
                      // For now, user will need to manually restart
                    }
                  }
                ]
              );
            } catch (error) {
              Alert.alert('Error', 'Failed to reset data: ' + (error instanceof Error ? error.message : 'Unknown error'));
            }
          },
        },
      ]
    );
  };

  const handleGenerateHistoricalData = () => {
    Alert.alert(
      'Generate Historical Data',
      'This will create sample data for the past 10 days. Existing entries for those dates will be updated. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Generate',
          style: 'default',
          onPress: async () => {
            try {
              const dailyEntryRepo = new DailyEntryRepository(storageService);
              const goalRepo = new GoalRepository(storageService);
              const goalVersioningService = new GoalVersioningService(goalRepo);
              const getDailyEntryUseCase = new GetDailyEntryUseCase(dailyEntryRepo, goalVersioningService);
              const addCalorieEntryUseCase = new AddCalorieEntryUseCase(dailyEntryRepo, getDailyEntryUseCase);

              // Sample food items with calories and metrics
              const sampleFoods = [
                { name: 'Chicken Breast', calories: 250, metrics: { protein: 46, fats: 5, carbs: 0, fiber: 0 } },
                { name: 'Salmon', calories: 280, metrics: { protein: 40, fats: 12, carbs: 0, fiber: 0 } },
                { name: 'Brown Rice', calories: 220, metrics: { protein: 5, fats: 2, carbs: 45, fiber: 4 } },
                { name: 'Broccoli', calories: 55, metrics: { protein: 4, fats: 0, carbs: 11, fiber: 5 } },
                { name: 'Greek Yogurt', calories: 150, metrics: { protein: 20, fats: 0, carbs: 9, fiber: 0 } },
                { name: 'Oatmeal', calories: 150, metrics: { protein: 5, fats: 3, carbs: 27, fiber: 4 } },
                { name: 'Banana', calories: 105, metrics: { protein: 1, fats: 0, carbs: 27, fiber: 3 } },
                { name: 'Eggs', calories: 140, metrics: { protein: 12, fats: 10, carbs: 1, fiber: 0 } },
                { name: 'Avocado', calories: 240, metrics: { protein: 3, fats: 22, carbs: 12, fiber: 10 } },
                { name: 'Whole Wheat Bread', calories: 80, metrics: { protein: 4, fats: 1, carbs: 15, fiber: 2 } },
              ];

              // Get enabled metrics from profile
              const enabledMetrics = profile?.enabledMetrics || [];
              
              // Get current and target weight for progression
              const currentWeight = profile?.currentWeight || goals?.weight || 70;
              const targetWeight = profile?.targetWeight || currentWeight;
              
              // Calculate weight progression from current to target over 10 days
              const weightDifference = targetWeight - currentWeight;
              const weightStep = weightDifference / 9; // 9 steps to go from day 1 to day 10

              for (let i = 1; i <= 10; i++) {
                const date = getDateDaysAgo(i);
                
                // Get or create entry for this date
                let entry = await getDailyEntryUseCase.execute(date);

                // Calculate weight for this day (progressing from current to target)
                // Day 1 (10 days ago) = currentWeight, Day 10 (1 day ago) = targetWeight
                const dayProgress = (i - 1) / 9; // 0 for day 1, 1 for day 10
                const baseWeight = currentWeight + (weightStep * (i - 1));
                // Add small random variation (±0.2 kg) to make it more realistic
                const randomVariation = (Math.random() - 0.5) * 0.4;
                const dailyWeight = Math.round((baseWeight + randomVariation) * 10) / 10;

                // Set random water intake (between 1000-3000 ml)
                const waterAmount = Math.floor(Math.random() * 2000) + 1000;
                
                // Update entry with weight and water
                entry = {
                  ...entry,
                  waterIntake: waterAmount,
                  goals: {
                    ...entry.goals,
                    weight: dailyWeight,
                  },
                };
                await dailyEntryRepo.saveEntry(entry);

                // Add 2-5 random food entries
                const numEntries = Math.floor(Math.random() * 4) + 2;
                const shuffledFoods = [...sampleFoods].sort(() => Math.random() - 0.5);
                
                for (let j = 0; j < numEntries && j < shuffledFoods.length; j++) {
                  const food = shuffledFoods[j];
                  // Only include enabled metrics
                  const metrics: Partial<Record<MetricType, number>> = {};
                  enabledMetrics.forEach(metric => {
                    if (food.metrics[metric] !== undefined) {
                      metrics[metric] = food.metrics[metric]!;
                    }
                  });
                  
                  await addCalorieEntryUseCase.execute(
                    date,
                    food.name,
                    food.calories,
                    metrics
                  );
                }
              }

              Alert.alert('Success', 'Historical data generated successfully for the past 10 days!');
            } catch (error) {
              Alert.alert('Error', error instanceof Error ? error.message : 'Failed to generate historical data');
            }
          },
        },
      ]
    );
  };

  if (!profile) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <ScrollView 
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
      >
      {/* Goals Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Goals</Text>
          {!editingGoals ? (
            <TouchableOpacity onPress={() => setEditingGoals(true)}>
              <Text style={styles.editButton}>Edit</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={handleSaveGoals}>
              <Text style={styles.saveButton}>Save</Text>
            </TouchableOpacity>
          )}
        </View>

        {editingGoals && goals ? (
          <>
            <View style={styles.field}>
              <Text style={styles.label}>Daily Calorie Goal</Text>
              <TextInput
                style={styles.input}
                keyboardType="number-pad"
                value={goals.calorieGoal.toString()}
                onChangeText={(value) => setGoals({ ...goals, calorieGoal: parseFloat(value) || 0 })}
              />
            </View>
            <View style={styles.field}>
              <Text style={styles.label}>Daily Water Goal (ml)</Text>
              <TextInput
                style={styles.input}
                keyboardType="number-pad"
                value={goals.waterGoal.toString()}
                onChangeText={(value) => setGoals({ ...goals, waterGoal: parseFloat(value) || 0 })}
              />
            </View>
            <View style={styles.field}>
              <Text style={styles.label}>Current Weight (kg)</Text>
              <TextInput
                style={styles.input}
                keyboardType="decimal-pad"
                value={goals.weight.toString()}
                onChangeText={(value) => setGoals({ ...goals, weight: parseFloat(value) || 0 })}
              />
            </View>
          </>
        ) : (
          <>
            <Text style={styles.infoText}>Calorie Goal: {profile.dailyCalorieGoal} kcal</Text>
            <Text style={styles.infoText}>Water Goal: {profile.dailyWaterGoal} ml</Text>
            <Text style={styles.infoText}>Current Weight: {profile.currentWeight} kg</Text>
            <Text style={styles.infoText}>Target Weight: {profile.targetWeight} kg</Text>
          </>
        )}
      </View>

      {/* Metrics Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Tracked Metrics</Text>
        <Text style={styles.sectionSubtitle}>Enable metrics to track when logging food</Text>
        {ALL_METRICS.map((metric) => (
          <TouchableOpacity
            key={metric}
            style={styles.metricRow}
            onPress={() => handleToggleMetric(metric)}
          >
            <Text style={styles.metricLabel}>{METRIC_LABELS[metric]}</Text>
            <View style={[
              styles.toggle,
              profile.enabledMetrics.includes(metric) && styles.toggleActive
            ]}>
              <View style={[
                styles.toggleCircle,
                profile.enabledMetrics.includes(metric) && styles.toggleCircleActive
              ]} />
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Legal Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Legal</Text>
        <TouchableOpacity
          style={styles.legalLink}
          onPress={() => setShowPrivacy(true)}
        >
          <Text style={styles.legalLinkText}>Privacy Policy</Text>
          <Text style={styles.legalLinkArrow}>→</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.legalLink}>
          <Text style={styles.legalLinkText}>Terms of Service</Text>
          <Text style={styles.legalLinkArrow}>→</Text>
        </TouchableOpacity>
      </View>

      {/* Developer Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Developer</Text>
        <TouchableOpacity
          style={styles.legalLink}
          onPress={handleResetOnboarding}
        >
          <Text style={styles.resetButtonText}>Reset Onboarding</Text>
          <Text style={styles.legalLinkArrow}>→</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.legalLink}
          onPress={handleGenerateHistoricalData}
        >
          <Text style={styles.resetButtonText}>Generate Historical Data (10 days)</Text>
          <Text style={styles.legalLinkArrow}>→</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.legalLink}
          onPress={handleResetAllData}
        >
          <Text style={[styles.resetButtonText, { color: Colors.error }]}>Reset All Data</Text>
          <Text style={styles.legalLinkArrow}>→</Text>
        </TouchableOpacity>
      </View>

      {/* About Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <Text style={styles.aboutText}>Weight Tracking App</Text>
        <Text style={styles.aboutText}>Version 1.0.0</Text>
      </View>

      {showPrivacy && (
        <PrivacyPolicy onClose={() => setShowPrivacy(false)} />
      )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  section: {
    backgroundColor: Colors.surface,
    margin: 20,
    marginBottom: 0,
    padding: 20,
    borderRadius: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 10,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 15,
  },
  editButton: {
    fontSize: 16,
    color: Colors.primary,
    fontWeight: '600',
  },
  saveButton: {
    fontSize: 16,
    color: Colors.accent,
    fontWeight: '600',
  },
  field: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: Colors.background,
    color: Colors.text,
  },
  infoText: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 10,
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.powderBlue,
  },
  metricLabel: {
    fontSize: 16,
    color: Colors.text,
  },
  toggle: {
    width: 50,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.powderBlue,
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  toggleActive: {
    backgroundColor: Colors.primary,
  },
  toggleCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: Colors.surface,
    alignSelf: 'flex-start',
  },
  toggleCircleActive: {
    alignSelf: 'flex-end',
  },
  legalLink: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.powderBlue,
  },
  legalLinkText: {
    fontSize: 16,
    color: Colors.primary,
  },
  resetButtonText: {
    fontSize: 16,
    color: Colors.accent,
  },
  legalLinkArrow: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
  aboutText: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 5,
  },
});

