import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Keyboard,
  SafeAreaView,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { CompleteOnboardingUseCase } from '@domain/useCases/CompleteOnboardingUseCase';
import { UserProfile } from '@domain/entities/UserProfile';
import { storageService } from '@data/storage/StorageService';
import { UserProfileRepository } from '@data/repositories/UserProfileRepository';
import { DailyEntryRepository } from '@data/repositories/DailyEntryRepository';
import { GoalRepository } from '@data/repositories/GoalRepository';
import { GoalVersioningService } from '@domain/services/GoalVersioningService';
import { setOnboardingCompleted } from '@shared/utils/onboardingUtils';
import { useAppStore } from '../stores/useAppStore';
import { Colors } from '@shared/constants/colors';

type OnboardingNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Onboarding'>;

interface OnboardingData {
  currentWeight: string;
  targetWeight: string;
  dailyCalorieGoal: string;
  dailyWaterGoal: string;
}

export function OnboardingScreen() {
  const navigation = useNavigation<OnboardingNavigationProp>();
  const { setOnboardingCompleted: setCompleted } = useAppStore();
  const [step, setStep] = useState(1);
  const [data, setData] = useState<OnboardingData>({
    currentWeight: '',
    targetWeight: '',
    dailyCalorieGoal: '',
    dailyWaterGoal: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const updateField = (field: keyof OnboardingData, value: string) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const validateStep = (): boolean => {
    switch (step) {
      case 1:
        const weight = parseFloat(data.currentWeight);
        return !isNaN(weight) && weight > 0;
      case 2:
        const target = parseFloat(data.targetWeight);
        return !isNaN(target) && target > 0;
      case 3:
        const calories = parseFloat(data.dailyCalorieGoal);
        return !isNaN(calories) && calories > 0;
      case 4:
        const water = parseFloat(data.dailyWaterGoal);
        return !isNaN(water) && water > 0;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (!validateStep()) {
      Alert.alert('Invalid Input', 'Please enter a valid positive number.');
      return;
    }

    // Dismiss keyboard and navigate immediately
    Keyboard.dismiss();
    
    if (step < 4) {
      setStep(step + 1);
    } else {
      handleComplete();
    }
  };

  const handleComplete = async () => {
    if (!validateStep()) {
      Alert.alert('Invalid Input', 'Please enter a valid positive number.');
      return;
    }

    setIsLoading(true);

    try {
      const profile: UserProfile = {
        currentWeight: parseFloat(data.currentWeight),
        targetWeight: parseFloat(data.targetWeight),
        dailyCalorieGoal: parseFloat(data.dailyCalorieGoal),
        dailyWaterGoal: parseFloat(data.dailyWaterGoal),
        enabledMetrics: [],
      };

      const userProfileRepo = new UserProfileRepository(storageService);
      const dailyEntryRepo = new DailyEntryRepository(storageService);
      const goalRepo = new GoalRepository(storageService);
      const goalVersioningService = new GoalVersioningService(goalRepo);

      const useCase = new CompleteOnboardingUseCase(
        userProfileRepo,
        dailyEntryRepo,
        goalRepo,
        goalVersioningService
      );

      await useCase.execute(profile);

      await setOnboardingCompleted(storageService, true);
      setCompleted(true);
    } catch (error) {
      Alert.alert('Error', error instanceof Error ? error.message : 'Failed to complete onboarding');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.title}>What's your current weight?</Text>
            <Text style={styles.subtitle}>Enter your current weight in kilograms</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., 70"
              keyboardType="decimal-pad"
              value={data.currentWeight}
              onChangeText={(value) => updateField('currentWeight', value)}
              autoFocus
            />
          </View>
        );
      case 2:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.title}>What's your target weight?</Text>
            <Text style={styles.subtitle}>Enter your target weight in kilograms</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., 65"
              keyboardType="decimal-pad"
              value={data.targetWeight}
              onChangeText={(value) => updateField('targetWeight', value)}
              autoFocus
            />
          </View>
        );
      case 3:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.title}>Daily calorie goal</Text>
            <Text style={styles.subtitle}>How many calories do you want to consume per day?</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., 2000"
              keyboardType="number-pad"
              value={data.dailyCalorieGoal}
              onChangeText={(value) => updateField('dailyCalorieGoal', value)}
              autoFocus
            />
          </View>
        );
      case 4:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.title}>Daily water goal</Text>
            <Text style={styles.subtitle}>How much water do you want to drink per day? (in ml)</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., 2000"
              keyboardType="number-pad"
              value={data.dailyWaterGoal}
              onChangeText={(value) => updateField('dailyWaterGoal', value)}
              autoFocus
            />
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${(step / 4) * 100}%` }]} />
        </View>

        {renderStep()}

        <View style={styles.buttonContainer}>
          {step > 1 && (
            <TouchableOpacity style={styles.backButton} onPress={handleBack}>
              <Text style={styles.backButtonText}>Back</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={[
              styles.nextButton,
              { flex: step > 1 ? 1 : 1 },
              isLoading && styles.nextButtonDisabled
            ]}
            onPress={handleNext}
            disabled={isLoading}
          >
            <Text style={styles.nextButtonText}>
              {step === 4 ? (isLoading ? 'Completing...' : 'Complete') : 'Next'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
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
    backgroundColor: Colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
    paddingTop: 60,
    justifyContent: 'center',
  },
  progressBar: {
    height: 4,
    backgroundColor: Colors.powderBlue,
    borderRadius: 2,
    marginBottom: 40,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 2,
  },
  stepContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    color: Colors.text,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 30,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 15,
    fontSize: 18,
    backgroundColor: Colors.surface,
    color: Colors.text,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 40,
    gap: 10,
  },
  backButton: {
    flex: 1,
    padding: 15,
    borderRadius: 8,
    backgroundColor: Colors.error,
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.surface,
  },
  nextButton: {
    flex: 1,
    padding: 15,
    borderRadius: 8,
    backgroundColor: Colors.primary,
    alignItems: 'center',
  },
  nextButtonDisabled: {
    opacity: 0.6,
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.surface,
  },
});

