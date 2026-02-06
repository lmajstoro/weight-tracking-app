import { DailyGoals } from '../entities/DailyGoals';

export interface IGoalRepository {
  getCurrentGoals(): Promise<DailyGoals | null>;
  saveCurrentGoals(goals: DailyGoals): Promise<void>;
}


