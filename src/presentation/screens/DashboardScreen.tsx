import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { WaterDonutChart } from '../components/WaterDonutChart';
import { CalorieEntryList } from '../components/CalorieEntryList';
import { MetricChart } from '../components/MetricChart';
import { METRIC_LABELS } from '@domain/constants/Metrics';
import { useDailyEntryStore } from '../stores/useDailyEntryStore';
import { useUserProfileStore } from '../stores/useUserProfileStore';
import { GetDailyEntryUseCase } from '@domain/useCases/GetDailyEntryUseCase';
import { storageService } from '@data/storage/StorageService';
import { DailyEntryRepository } from '@data/repositories/DailyEntryRepository';
import { GoalRepository } from '@data/repositories/GoalRepository';
import { UserProfileRepository } from '@data/repositories/UserProfileRepository';
import { GoalVersioningService } from '@domain/services/GoalVersioningService';
import { getTodayDate } from '@shared/utils/dateUtils';
import { getTotalCalories } from '@domain/entities/DailyEntry';
import { Colors } from '@shared/constants/colors';

export function DashboardScreen() {
  const { currentEntry, setCurrentEntry, isLoading, setLoading } = useDailyEntryStore();
  const { profile } = useUserProfileStore();
  const [refreshing, setRefreshing] = useState(false);

  const loadTodayEntry = async () => {
    try {
      setLoading(true);
      const today = getTodayDate();
      const dailyEntryRepo = new DailyEntryRepository(storageService);
      const goalRepo = new GoalRepository(storageService);
      const goalVersioningService = new GoalVersioningService(goalRepo);
      const getDailyEntryUseCase = new GetDailyEntryUseCase(dailyEntryRepo, goalVersioningService);
      
      const entry = await getDailyEntryUseCase.execute(today);
      setCurrentEntry(entry);

      // Also load user profile
      const userProfileRepo = new UserProfileRepository(storageService);
      const userProfile = await userProfileRepo.getProfile();
      if (userProfile) {
        useUserProfileStore.getState().setProfile(userProfile);
      }
    } catch (error) {
      Alert.alert('Error', error instanceof Error ? error.message : 'Failed to load today\'s entry');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTodayEntry();
  }, []);

  // Refresh when screen comes into focus (e.g., when navigating back from Settings)
  useFocusEffect(
    React.useCallback(() => {
      loadTodayEntry();
    }, [])
  );

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadTodayEntry();
    setRefreshing(false);
  };

  if (isLoading && !currentEntry) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  if (!currentEntry) {
    return (
      <View style={styles.container}>
        <Text>No entry found</Text>
      </View>
    );
  }

  const totalCalories = getTotalCalories(currentEntry);

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
      >
        <View style={styles.content}>
        <WaterDonutChart entry={currentEntry} onUpdate={loadTodayEntry} />
        
        <View style={styles.section}>
          <View style={styles.calorieHeader}>
            <Text style={styles.calorieTotal}>
              <Text style={totalCalories > currentEntry.goals.calorieGoal ? styles.calorieOver : null}>
                {totalCalories}
              </Text>
              {' / '}
              {currentEntry.goals.calorieGoal} kcal
            </Text>
          </View>
          <View style={styles.progressBarContainer}>
            <View 
              style={[
                styles.progressBarFill,
                {
                  width: `${Math.min((totalCalories / currentEntry.goals.calorieGoal) * 100, 100)}%`,
                  backgroundColor: totalCalories > currentEntry.goals.calorieGoal ? Colors.error : Colors.primary,
                }
              ]}
            />
          </View>
          <CalorieEntryList 
            entry={currentEntry} 
            enabledMetrics={profile?.enabledMetrics || []}
            onUpdate={loadTodayEntry} 
          />
        </View>

        {/* Individual Metric Sections - 2 per row */}
        {profile?.enabledMetrics && profile.enabledMetrics.length > 0 && (
          <View style={styles.metricsRowContainer}>
            {profile.enabledMetrics.map((metric, index) => (
              <View key={metric} style={styles.metricSection}>
                <Text style={styles.metricTitle}>{METRIC_LABELS[metric]}</Text>
                <View style={styles.metricChartContainer}>
                  <MetricChart
                    entry={currentEntry}
                    metric={metric}
                  />
                </View>
              </View>
            ))}
          </View>
        )}
      </View>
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
  content: {
    padding: 20,
  },
  section: {
    marginTop: 30,
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 20,
  },
  calorieHeader: {
    marginBottom: 10,
  },
  calorieTotal: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  calorieOver: {
    color: Colors.error,
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: Colors.powderBlue,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 15,
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  metricsRowContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 30,
    justifyContent: 'space-between',
  },
  metricSection: {
    width: '48%',
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
  },
  metricTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 10,
    color: Colors.text,
  },
  metricChartContainer: {
    alignItems: 'center',
  },
});

