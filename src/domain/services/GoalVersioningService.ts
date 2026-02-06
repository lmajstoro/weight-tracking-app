import { DailyGoals } from '../entities/DailyGoals';
import { IGoalRepository } from '../repositories/IGoalRepository';

export class GoalVersioningService {
  constructor(private goalRepository: IGoalRepository) {}

  /**
   * Gets the current goals from the repository.
   * This represents the goals that should be used for new entries.
   */
  async getCurrentGoals(): Promise<DailyGoals> {
    const goals = await this.goalRepository.getCurrentGoals();
    if (!goals) {
      throw new Error('No goals found. User must complete onboarding first.');
    }
    return goals;
  }

  /**
   * Creates a snapshot of the current goals.
   * This should be called when creating a new DailyEntry to preserve
   * the goals that were valid at that point in time.
   */
  async snapshotCurrentGoals(): Promise<DailyGoals> {
    const currentGoals = await this.getCurrentGoals();
    // Return a copy to ensure immutability
    return { ...currentGoals };
  }
}


