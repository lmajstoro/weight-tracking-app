import { DailyEntry } from '../entities/DailyEntry';
import { IDailyEntryRepository } from '../repositories/IDailyEntryRepository';

export class GetHistoryEntriesUseCase {
  constructor(private dailyEntryRepository: IDailyEntryRepository) {}

  async execute(startDate: string, endDate: string): Promise<DailyEntry[]> {
    // Validate date formats
    if (!/^\d{4}-\d{2}-\d{2}$/.test(startDate) || !/^\d{4}-\d{2}-\d{2}$/.test(endDate)) {
      throw new Error('Invalid date format. Expected YYYY-MM-DD');
    }

    if (startDate > endDate) {
      throw new Error('Start date must be before or equal to end date');
    }

    return this.dailyEntryRepository.getEntriesInRange(startDate, endDate);
  }
}


