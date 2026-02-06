import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
  Modal,
} from 'react-native';
import { DailyEntry } from '@domain/entities/DailyEntry';
import { CalorieEntryForm } from './CalorieEntryForm';
import { DeleteCalorieEntryUseCase } from '@domain/useCases/DeleteCalorieEntryUseCase';
import { storageService } from '@data/storage/StorageService';
import { DailyEntryRepository } from '@data/repositories/DailyEntryRepository';
import { GoalRepository } from '@data/repositories/GoalRepository';
import { GoalVersioningService } from '@domain/services/GoalVersioningService';
import { GetDailyEntryUseCase } from '@domain/useCases/GetDailyEntryUseCase';
import { getTodayDate } from '@shared/utils/dateUtils';
import { MetricType } from '@domain/constants/Metrics';
import { METRIC_LABELS, METRIC_UNITS } from '@domain/constants/Metrics';
import { Colors } from '@shared/constants/colors';

interface CalorieEntryListProps {
  entry: DailyEntry;
  enabledMetrics: MetricType[];
  onUpdate: () => void;
}

export function CalorieEntryList({ entry, enabledMetrics, onUpdate }: CalorieEntryListProps) {
  const [editingEntry, setEditingEntry] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [expandedEntries, setExpandedEntries] = useState<Set<string>>(new Set());

  const handleDelete = async (entryId: string) => {
    Alert.alert(
      'Delete Entry',
      'Are you sure you want to delete this entry?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              const today = getTodayDate();
              const dailyEntryRepo = new DailyEntryRepository(storageService);
              const goalRepo = new GoalRepository(storageService);
              const goalVersioningService = new GoalVersioningService(goalRepo);
              const getDailyEntryUseCase = new GetDailyEntryUseCase(dailyEntryRepo, goalVersioningService);
              const deleteCalorieEntryUseCase = new DeleteCalorieEntryUseCase(dailyEntryRepo, getDailyEntryUseCase);
              
              await deleteCalorieEntryUseCase.execute(today, entryId);
              onUpdate();
            } catch (error) {
              Alert.alert('Error', error instanceof Error ? error.message : 'Failed to delete entry');
            }
          },
        },
      ]
    );
  };

  const renderMetric = (metric: MetricType, value: number) => {
    if (!entry.goals || !entry.goals.calorieGoal) return null;
    return (
      <Text style={styles.metric}>
        {METRIC_LABELS[metric]}: {value} {METRIC_UNITS[metric]}
      </Text>
    );
  };

  const toggleEntry = (entryId: string) => {
    setExpandedEntries(prev => {
      const newSet = new Set(prev);
      if (newSet.has(entryId)) {
        newSet.delete(entryId);
      } else {
        newSet.add(entryId);
      }
      return newSet;
    });
  };

  const renderEntry = ({ item }: { item: typeof entry.calorieEntries[0] }) => {
    const hasMetrics = Object.keys(item.metrics).length > 0;
    const isExpanded = expandedEntries.has(item.id);

    return (
      <View style={styles.entry}>
        <TouchableOpacity
          style={styles.entryHeader}
          onPress={() => toggleEntry(item.id)}
          activeOpacity={0.7}
        >
          <View style={styles.entryInfo}>
            <Text style={styles.foodName}>
              {item.foodName} - {item.calories} kcal
            </Text>
          </View>
          <View style={styles.entryActions}>
            <TouchableOpacity
              style={styles.editButton}
              onPress={(e) => {
                e.stopPropagation();
                setEditingEntry(item.id);
              }}
            >
              <Text style={styles.editButtonText}>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={(e) => {
                e.stopPropagation();
                handleDelete(item.id);
              }}
            >
              <Text style={styles.deleteButtonText}>Delete</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
        {isExpanded && hasMetrics && (
          <View style={styles.metricsContainer}>
            {Object.entries(item.metrics).map(([key, value]) => (
              <View key={key}>
                {renderMetric(key as MetricType, value)}
              </View>
            ))}
          </View>
        )}
      </View>
    );
  };

  return (
    <View>
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => setShowAddForm(true)}
      >
        <Text style={styles.addButtonText}>+ Add Food Entry</Text>
      </TouchableOpacity>

      {entry.calorieEntries.length === 0 ? (
        <Text style={styles.emptyText}>No entries yet. Add your first meal!</Text>
      ) : (
        <FlatList
          data={entry.calorieEntries}
          renderItem={renderEntry}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
        />
      )}

      <Modal
        visible={showAddForm || editingEntry !== null}
        animationType="slide"
        transparent={true}
        onRequestClose={() => {
          setShowAddForm(false);
          setEditingEntry(null);
        }}
      >
        <CalorieEntryForm
          entry={entry}
          editingEntryId={editingEntry}
          enabledMetrics={enabledMetrics}
          onClose={() => {
            setShowAddForm(false);
            setEditingEntry(null);
          }}
          onSave={onUpdate}
        />
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  addButton: {
    backgroundColor: Colors.primary,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  },
  addButtonText: {
    color: Colors.surface,
    fontSize: 16,
    fontWeight: '600',
  },
  emptyText: {
    textAlign: 'center',
    color: Colors.textSecondary,
    marginTop: 20,
    fontSize: 14,
  },
  entry: {
    backgroundColor: Colors.background,
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  entryInfo: {
    flex: 1,
    marginRight: 10,
  },
  foodName: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
  },
  entryActions: {
    flexDirection: 'row',
  },
  editButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: Colors.primary,
    borderRadius: 6,
    marginRight: 8,
  },
  editButtonText: {
    color: Colors.surface,
    fontSize: 12,
    fontWeight: '600',
  },
  deleteButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: Colors.error,
    borderRadius: 6,
  },
  deleteButtonText: {
    color: Colors.surface,
    fontSize: 12,
    fontWeight: '600',
  },
  metricsContainer: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  metric: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 5,
  },
});

