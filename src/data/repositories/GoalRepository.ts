import { DailyGoals } from '@domain/entities/DailyGoals';
import { IGoalRepository } from '@domain/repositories/IGoalRepository';
import { StorageService } from '../storage/StorageService';
import { STORAGE_KEYS } from '../storage/StorageKeys';

export class GoalRepository implements IGoalRepository {
  constructor(private storage: StorageService) {}

  async getCurrentGoals(): Promise<DailyGoals | null> {
    return await this.storage.get<DailyGoals>(STORAGE_KEYS.CURRENT_GOALS);
  }

  async saveCurrentGoals(goals: DailyGoals): Promise<void> {
    await this.storage.set(STORAGE_KEYS.CURRENT_GOALS, goals);
  }
}

