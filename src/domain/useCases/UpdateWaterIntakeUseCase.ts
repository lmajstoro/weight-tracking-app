import { IDailyEntryRepository } from '../repositories/IDailyEntryRepository';
import { GetDailyEntryUseCase } from './GetDailyEntryUseCase';

export class UpdateWaterIntakeUseCase {
  constructor(
    private dailyEntryRepository: IDailyEntryRepository,
    private getDailyEntryUseCase: GetDailyEntryUseCase
  ) {}

  async execute(date: string, amount: number): Promise<void> {
    const entry = await this.getDailyEntryUseCase.execute(date);
    
    const newWaterIntake = Math.max(0, entry.waterIntake + amount);
    
    const updatedEntry = {
      ...entry,
      waterIntake: newWaterIntake,
    };

    await this.dailyEntryRepository.saveEntry(updatedEntry);
  }
}


