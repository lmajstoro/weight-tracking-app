import { UserProfile, validateUserProfile } from '../entities/UserProfile';
import { DailyGoals, validateDailyGoals } from '../entities/DailyGoals';
import { DailyEntry } from '../entities/DailyEntry';
import { IUserProfileRepository } from '../repositories/IUserProfileRepository';
import { IDailyEntryRepository } from '../repositories/IDailyEntryRepository';
import { IGoalRepository } from '../repositories/IGoalRepository';
import { GoalVersioningService } from '../services/GoalVersioningService';

export class CompleteOnboardingUseCase {
  constructor(
    private userProfileRepository: IUserProfileRepository,
    private dailyEntryRepository: IDailyEntryRepository,
    private goalRepository: IGoalRepository,
    private goalVersioningService: GoalVersioningService
  ) {}

  async execute(profile: UserProfile): Promise<void> {
    if (!validateUserProfile(profile)) {
      throw new Error('Invalid user profile data');
    }

    // Save user profile
    await this.userProfileRepository.saveProfile(profile);

    // Create initial goals
    const initialGoals: DailyGoals = {
      calorieGoal: profile.dailyCalorieGoal,
      waterGoal: profile.dailyWaterGoal,
      weight: profile.currentWeight,
    };

    if (!validateDailyGoals(initialGoals)) {
      throw new Error('Invalid goals data');
    }

    // Save current goals
    await this.goalRepository.saveCurrentGoals(initialGoals);

    // Create today's entry with initial goals snapshot
    const today = new Date().toISOString().split('T')[0];
    const todayEntry: DailyEntry = {
      date: today,
      goals: { ...initialGoals }, // snapshot
      waterIntake: 0,
      calorieEntries: [],
      metrics: {},
    };

    await this.dailyEntryRepository.saveEntry(todayEntry);
  }
}


