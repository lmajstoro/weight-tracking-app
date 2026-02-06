import { DailyGoals } from './DailyGoals';
import { CalorieEntry, validateCalorieEntry } from './CalorieEntry';
import { MetricType } from '../constants/Metrics';

export interface DailyEntry {
  date: string; // ISO date format (YYYY-MM-DD)
  goals: DailyGoals; // snapshot of goals at that date
  waterIntake: number; // in ml
  calorieEntries: CalorieEntry[];
  metrics: Partial<Record<MetricType, number>>; // aggregated metrics for the day
}

export function validateDailyEntry(entry: DailyEntry): boolean {
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(entry.date) &&
    entry.waterIntake >= 0 &&
    entry.calorieEntries.every(validateCalorieEntry)
  );
}

export function getTotalCalories(entry: DailyEntry): number {
  return entry.calorieEntries.reduce((sum, e) => sum + e.calories, 0);
}

export function getTotalMetric(entry: DailyEntry, metric: MetricType): number {
  const fromEntries = entry.calorieEntries.reduce(
    (sum, e) => sum + (e.metrics[metric] || 0),
    0
  );
  return fromEntries;
}

