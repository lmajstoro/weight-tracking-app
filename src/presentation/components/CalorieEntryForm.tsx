import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
  Alert,
} from 'react-native';
import { DailyEntry } from '@domain/entities/DailyEntry';
import { AddCalorieEntryUseCase } from '@domain/useCases/AddCalorieEntryUseCase';
import { UpdateCalorieEntryUseCase } from '@domain/useCases/UpdateCalorieEntryUseCase';
import { storageService } from '@data/storage/StorageService';
import { DailyEntryRepository } from '@data/repositories/DailyEntryRepository';
import { GoalRepository } from '@data/repositories/GoalRepository';
import { GoalVersioningService } from '@domain/services/GoalVersioningService';
import { GetDailyEntryUseCase } from '@domain/useCases/GetDailyEntryUseCase';
import { getTodayDate } from '@shared/utils/dateUtils';
import { MetricType } from '@domain/constants/Metrics';
import { METRIC_LABELS, METRIC_UNITS } from '@domain/constants/Metrics';
import { Colors } from '@shared/constants/colors';

interface CalorieEntryFormProps {
  entry: DailyEntry;
  editingEntryId: string | null;
  enabledMetrics: MetricType[];
  onClose: () => void;
  onSave: () => void;
}

export function CalorieEntryForm({ entry, editingEntryId, enabledMetrics, onClose, onSave }: CalorieEntryFormProps) {
  const [foodName, setFoodName] = useState('');
  const [calories, setCalories] = useState('');
  const [metrics, setMetrics] = useState<Partial<Record<MetricType, string>>>({});

  useEffect(() => {
    if (editingEntryId) {
      const existingEntry = entry.calorieEntries.find(e => e.id === editingEntryId);
      if (existingEntry) {
        setFoodName(existingEntry.foodName);
        setCalories(existingEntry.calories.toString());
        const metricValues: Partial<Record<MetricType, string>> = {};
        Object.entries(existingEntry.metrics).forEach(([key, value]) => {
          metricValues[key as MetricType] = value.toString();
        });
        setMetrics(metricValues);
      }
    }
  }, [editingEntryId, entry]);

  const handleSave = async () => {
    if (!foodName.trim()) {
      Alert.alert('Error', 'Please enter a food name');
      return;
    }

    const caloriesNum = parseFloat(calories);
    if (isNaN(caloriesNum) || caloriesNum < 0) {
      Alert.alert('Error', 'Please enter a valid calorie amount');
      return;
    }

    const metricValues: Partial<Record<MetricType, number>> = {};
    Object.entries(metrics).forEach(([key, value]) => {
      const numValue = parseFloat(value || '0');
      if (!isNaN(numValue) && numValue >= 0) {
        metricValues[key as MetricType] = numValue;
      }
    });

    try {
      const today = getTodayDate();
      const dailyEntryRepo = new DailyEntryRepository(storageService);
      const goalRepo = new GoalRepository(storageService);
      const goalVersioningService = new GoalVersioningService(goalRepo);
      const getDailyEntryUseCase = new GetDailyEntryUseCase(dailyEntryRepo, goalVersioningService);

      if (editingEntryId) {
        const updateCalorieEntryUseCase = new UpdateCalorieEntryUseCase(dailyEntryRepo, getDailyEntryUseCase);
        await updateCalorieEntryUseCase.execute(today, editingEntryId, {
          foodName,
          calories: caloriesNum,
          metrics: metricValues,
        });
      } else {
        const addCalorieEntryUseCase = new AddCalorieEntryUseCase(dailyEntryRepo, getDailyEntryUseCase);
        await addCalorieEntryUseCase.execute(today, foodName, caloriesNum, metricValues);
      }

      onSave();
      onClose();
    } catch (error) {
      Alert.alert('Error', error instanceof Error ? error.message : 'Failed to save entry');
    }
  };

  const updateMetric = (metric: MetricType, value: string) => {
    setMetrics(prev => ({ ...prev, [metric]: value }));
  };

  return (
    <View style={styles.modalOverlay}>
      <View style={styles.modalContent}>
        <View style={styles.header}>
          <Text style={styles.title}>
            {editingEntryId ? 'Edit Food Entry' : 'Add Food Entry'}
          </Text>
          <TouchableOpacity onPress={onClose}>
            <Text style={styles.closeButton}>✕</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.form}>
          <View style={styles.field}>
            <Text style={styles.label}>Food Name</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Grilled Chicken"
              value={foodName}
              onChangeText={setFoodName}
              autoFocus
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Calories</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., 250"
              keyboardType="number-pad"
              value={calories}
              onChangeText={setCalories}
            />
          </View>

          {enabledMetrics.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Macronutrients (optional)</Text>
              {enabledMetrics.map((metric) => (
                <View key={metric} style={styles.field}>
                  <Text style={styles.label}>
                    {METRIC_LABELS[metric]} ({METRIC_UNITS[metric]})
                  </Text>
                  <TextInput
                    style={styles.input}
                    placeholder="0"
                    keyboardType="decimal-pad"
                    value={metrics[metric] || ''}
                    onChangeText={(value) => updateMetric(metric, value)}
                  />
                </View>
              ))}
            </>
          )}
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Save</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(41, 50, 65, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '90%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
  },
  closeButton: {
    fontSize: 24,
    color: Colors.textSecondary,
  },
  form: {
    padding: 20,
  },
  field: {
    marginBottom: 20,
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
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginTop: 10,
    marginBottom: 15,
  },
  hint: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontStyle: 'italic',
  },
  footer: {
    flexDirection: 'row',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    gap: 10,
  },
  cancelButton: {
    flex: 1,
    padding: 15,
    borderRadius: 8,
    backgroundColor: Colors.error,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.surface,
  },
  saveButton: {
    flex: 1,
    padding: 15,
    borderRadius: 8,
    backgroundColor: Colors.primary,
    alignItems: 'center',
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.surface,
  },
});

