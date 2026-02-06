export interface DailyGoals {
  calorieGoal: number;
  waterGoal: number; // in ml
  weight: number; // weight at that date
}

export function validateDailyGoals(goals: DailyGoals): boolean {
  return (
    goals.calorieGoal > 0 &&
    goals.waterGoal > 0 &&
    goals.weight > 0
  );
}


