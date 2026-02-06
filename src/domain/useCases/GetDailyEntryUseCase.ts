import { DailyEntry } from '../entities/DailyEntry';
import { IDailyEntryRepository } from '../repositories/IDailyEntryRepository';
import { IGoalRepository } from '../repositories/IGoalRepository';
import { GoalVersioningService } from '../services/GoalVersioningService';

export class GetDailyEntryUseCase {
  constructor(
    private dailyEntryRepository: IDailyEntryRepository,
    private goalVersioningService: GoalVersioningService
  ) {}

  async execute(date: string): Promise<DailyEntry> {
    // Validate date format (YYYY-MM-DD)
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      throw new Error('Invalid date format. Expected YYYY-MM-DD');
    }

    let entry = await this.dailyEntryRepository.getEntryByDate(date);

    // If entry doesn't exist, create one with current goals
    if (!entry) {
      const currentGoals = await this.goalVersioningService.snapshotCurrentGoals();
      entry = {
        date,
        goals: currentGoals,
        waterIntake: 0,
        calorieEntries: [],
        metrics: {},
      };
      await this.dailyEntryRepository.saveEntry(entry);
    }

    return entry;
  }
}


