import { MetricType } from '../constants/Metrics';

export interface CalorieEntry {
  id: string;
  foodName: string;
  calories: number;
  metrics: Partial<Record<MetricType, number>>; // only enabled metrics
}

export function validateCalorieEntry(entry: CalorieEntry): boolean {
  return (
    entry.id.length > 0 &&
    entry.foodName.trim().length > 0 &&
    entry.calories >= 0 &&
    Object.values(entry.metrics).every(value => value !== undefined && value >= 0)
  );
}


