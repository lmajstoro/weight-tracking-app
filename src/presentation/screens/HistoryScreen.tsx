import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GetDailyEntryUseCase } from '@domain/useCases/GetDailyEntryUseCase';
import { storageService } from '@data/storage/StorageService';
import { DailyEntryRepository } from '@data/repositories/DailyEntryRepository';
import { GoalRepository } from '@data/repositories/GoalRepository';
import { GoalVersioningService } from '@domain/services/GoalVersioningService';
import { DailyEntry } from '@domain/entities/DailyEntry';
import { getTotalCalories } from '@domain/entities/DailyEntry';
import { formatDate, parseDate, getDateDaysAgo } from '@shared/utils/dateUtils';
import { WaterDonutChart } from '../components/WaterDonutChart';
import { CalorieEntryList } from '../components/CalorieEntryList';
import { useUserProfileStore } from '../stores/useUserProfileStore';
import { UserProfileRepository } from '@data/repositories/UserProfileRepository';
import { Colors } from '@shared/constants/colors';

export function HistoryScreen() {
  const [selectedDate, setSelectedDate] = useState(formatDate(new Date()));
  const [entry, setEntry] = useState<DailyEntry | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { profile, setProfile } = useUserProfileStore();

  useEffect(() => {
    loadEntry();
    loadProfile();
  }, [selectedDate]);

  const loadProfile = async () => {
    const userProfileRepo = new UserProfileRepository(storageService);
    const userProfile = await userProfileRepo.getProfile();
    if (userProfile) {
      setProfile(userProfile);
    }
  };

  const loadEntry = async () => {
    try {
      setIsLoading(true);
      const dailyEntryRepo = new DailyEntryRepository(storageService);
      const goalRepo = new GoalRepository(storageService);
      const goalVersioningService = new GoalVersioningService(goalRepo);
      const getDailyEntryUseCase = new GetDailyEntryUseCase(dailyEntryRepo, goalVersioningService);
      
      const dailyEntry = await getDailyEntryUseCase.execute(selectedDate);
      setEntry(dailyEntry);
    } catch (error) {
      Alert.alert('Error', error instanceof Error ? error.message : 'Failed to load entry');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDateChange = (days: number) => {
    const newDate = parseDate(selectedDate);
    newDate.setDate(newDate.getDate() + days);
    setSelectedDate(formatDate(newDate));
  };

  const handleUpdate = () => {
    loadEntry();
  };

  if (isLoading && !entry) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  if (!entry) {
    return (
      <View style={styles.container}>
        <Text>No entry found</Text>
      </View>
    );
  }

  const totalCalories = getTotalCalories(entry);

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.dateSelector}>
          <TouchableOpacity onPress={() => handleDateChange(-1)} style={styles.dateButton}>
            <Text style={styles.dateButtonText}>← Previous</Text>
          </TouchableOpacity>
          <View style={styles.dateDisplay}>
            <Text style={styles.dateText}>{selectedDate}</Text>
          </View>
          <TouchableOpacity 
            onPress={() => handleDateChange(1)} 
            style={styles.dateButton}
            disabled={selectedDate >= formatDate(new Date())}
          >
            <Text style={[styles.dateButtonText, selectedDate >= formatDate(new Date()) && styles.dateButtonDisabled]}>
              Next →
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <View style={styles.goalsInfo}>
            <Text style={styles.goalsTitle}>Goals for this day</Text>
            <Text style={styles.goalsText}>
              Calories: {entry.goals.calorieGoal} kcal | Water: {entry.goals.waterGoal} ml | Weight: {entry.goals.weight} kg
            </Text>
          </View>

          <WaterDonutChart entry={entry} onUpdate={handleUpdate} />
          
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Calories</Text>
            <Text style={styles.calorieTotal}>
              {totalCalories} / {entry.goals.calorieGoal} kcal
            </Text>
            <CalorieEntryList 
              entry={entry} 
              enabledMetrics={profile?.enabledMetrics || []}
              onUpdate={handleUpdate} 
            />
          </View>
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
  dateSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  dateButton: {
    padding: 10,
  },
  dateButtonText: {
    fontSize: 16,
    color: Colors.primary,
    fontWeight: '600',
  },
  dateButtonDisabled: {
    color: Colors.powderBlue,
  },
  dateDisplay: {
    flex: 1,
    alignItems: 'center',
  },
  dateText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  content: {
    padding: 20,
  },
  goalsInfo: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
  },
  goalsTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 5,
    color: Colors.text,
  },
  goalsText: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  section: {
    marginTop: 30,
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: Colors.text,
  },
  calorieTotal: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: 15,
  },
});

