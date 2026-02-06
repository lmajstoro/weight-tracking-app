import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Colors } from '@shared/constants/colors';
import { DailyEntry } from '@domain/entities/DailyEntry';
import { UpdateWaterIntakeUseCase } from '@domain/useCases/UpdateWaterIntakeUseCase';
import { storageService } from '@data/storage/StorageService';
import { DailyEntryRepository } from '@data/repositories/DailyEntryRepository';
import { GoalRepository } from '@data/repositories/GoalRepository';
import { GoalVersioningService } from '@domain/services/GoalVersioningService';
import { GetDailyEntryUseCase } from '@domain/useCases/GetDailyEntryUseCase';
import { getTodayDate } from '@shared/utils/dateUtils';

interface WaterDonutChartProps {
  entry: DailyEntry;
  onUpdate: () => void;
}

const SIZE = 200;
const STROKE_WIDTH = 20;
const RADIUS = (SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function WaterDonutChart({ entry, onUpdate }: WaterDonutChartProps) {
  const progress = Math.min(entry.waterIntake / entry.goals.waterGoal, 1);
  const strokeDashoffset = CIRCUMFERENCE * (1 - progress);
  const percentage = Math.round(progress * 100);

  const handleAddWater = async () => {
    try {
      const today = getTodayDate();
      const dailyEntryRepo = new DailyEntryRepository(storageService);
      const goalRepo = new GoalRepository(storageService);
      const goalVersioningService = new GoalVersioningService(goalRepo);
      const getDailyEntryUseCase = new GetDailyEntryUseCase(dailyEntryRepo, goalVersioningService);
      const updateWaterIntakeUseCase = new UpdateWaterIntakeUseCase(dailyEntryRepo, getDailyEntryUseCase);
      
      await updateWaterIntakeUseCase.execute(today, 200);
      onUpdate();
    } catch (error) {
      console.error('Error adding water:', error);
    }
  };

  const handleRemoveWater = async () => {
    try {
      const today = getTodayDate();
      const dailyEntryRepo = new DailyEntryRepository(storageService);
      const goalRepo = new GoalRepository(storageService);
      const goalVersioningService = new GoalVersioningService(goalRepo);
      const getDailyEntryUseCase = new GetDailyEntryUseCase(dailyEntryRepo, goalVersioningService);
      const updateWaterIntakeUseCase = new UpdateWaterIntakeUseCase(dailyEntryRepo, getDailyEntryUseCase);
      
      await updateWaterIntakeUseCase.execute(today, -200);
      onUpdate();
    } catch (error) {
      console.error('Error removing water:', error);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.chartContainer}>
        <Svg width={SIZE} height={SIZE} style={styles.svg}>
          {/* Background circle */}
          <Circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            stroke={Colors.powderBlue}
            strokeWidth={STROKE_WIDTH}
            fill="none"
          />
          {/* Progress circle */}
          <Circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            stroke={Colors.primary}
            strokeWidth={STROKE_WIDTH}
            fill="none"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
          />
        </Svg>
        <View style={styles.centerContent}>
          <Text style={styles.percentage}>{percentage}%</Text>
          <Text style={styles.amount}>
            {entry.waterIntake} / {entry.goals.waterGoal} ml
          </Text>
        </View>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity
          style={styles.removeButton}
          onPress={handleRemoveWater}
          onLongPress={handleRemoveWater}
        >
          <Text style={styles.buttonText}>-200 ml</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.addButton}
          onPress={handleAddWater}
        >
          <Text style={styles.buttonText}>+200 ml</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 20,
  },
  chartContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  svg: {
    position: 'absolute',
  },
  centerContent: {
    width: SIZE,
    height: SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  percentage: {
    fontSize: 36,
    fontWeight: 'bold',
    color: Colors.text,
  },
  amount: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 5,
  },
  controls: {
    flexDirection: 'row',
    marginTop: 20,
    gap: 15,
  },
  addButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
    minWidth: 120,
  },
  removeButton: {
    backgroundColor: Colors.error,
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
    minWidth: 120,
  },
  buttonText: {
    color: Colors.surface,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});

