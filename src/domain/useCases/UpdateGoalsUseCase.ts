import { DailyGoals, validateDailyGoals } from '../entities/DailyGoals';
import { IGoalRepository } from '../repositories/IGoalRepository';
import { IUserProfileRepository } from '../repositories/IUserProfileRepository';
import { IDailyEntryRepository } from '../repositories/IDailyEntryRepository';
import { GoalVersioningService } from '../services/GoalVersioningService';

export class UpdateGoalsUseCase {
  constructor(
    private goalRepository: IGoalRepository,
    private userProfileRepository: IUserProfileRepository,
    private dailyEntryRepository: IDailyEntryRepository,
    private goalVersioningService: GoalVersioningService
  ) {}

  async execute(goals: DailyGoals, todayDate?: string): Promise<void> {
    if (!validateDailyGoals(goals)) {
      throw new Error('Invalid goals data');
    }

    // Save new current goals
    // Note: Historical entries keep their goal snapshots, but today's entry will be updated
    await this.goalRepository.saveCurrentGoals(goals);

    // Update user profile to reflect new goals
    const profile = await this.userProfileRepository.getProfile();
    if (profile) {
      const updatedProfile = {
        ...profile,
        dailyCalorieGoal: goals.calorieGoal,
        dailyWaterGoal: goals.waterGoal,
        currentWeight: goals.weight,
      };
      await this.userProfileRepository.saveProfile(updatedProfile);
    }

    // Update today's entry goal snapshot if it exists
    if (todayDate) {
      const todayEntry = await this.dailyEntryRepository.getEntryByDate(todayDate);
      if (todayEntry) {
        const updatedEntry = {
          ...todayEntry,
          goals: { ...goals }, // Update goal snapshot for today
        };
        await this.dailyEntryRepository.saveEntry(updatedEntry);
      }
    }
  }
}

