import { MetricType } from '../constants/Metrics';

export interface UserProfile {
  currentWeight: number;
  targetWeight: number;
  dailyCalorieGoal: number;
  dailyWaterGoal: number; // in ml
  enabledMetrics: MetricType[];
}

export function validateUserProfile(profile: UserProfile): boolean {
  return (
    profile.currentWeight > 0 &&
    profile.targetWeight > 0 &&
    profile.dailyCalorieGoal > 0 &&
    profile.dailyWaterGoal > 0 &&
    Array.isArray(profile.enabledMetrics)
  );
}

export function createDefaultUserProfile(): UserProfile {
  return {
    currentWeight: 70,
    targetWeight: 70,
    dailyCalorieGoal: 2000,
    dailyWaterGoal: 2000,
    enabledMetrics: [],
  };
}


