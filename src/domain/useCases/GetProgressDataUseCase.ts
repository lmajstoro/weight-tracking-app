import { DailyEntry } from '../entities/DailyEntry';
import { IDailyEntryRepository } from '../repositories/IDailyEntryRepository';
import { MetricType } from '../constants/Metrics';

export interface ProgressDataPoint {
  date: string;
  weight: number;
  waterIntake: number;
  calories: number;
  metrics: Partial<Record<MetricType, number>>;
}

export class GetProgressDataUseCase {
  constructor(private dailyEntryRepository: IDailyEntryRepository) {}

  async execute(startDate: string, endDate: string): Promise<ProgressDataPoint[]> {
    // Validate date formats
    if (!/^\d{4}-\d{2}-\d{2}$/.test(startDate) || !/^\d{4}-\d{2}-\d{2}$/.test(endDate)) {
      throw new Error('Invalid date format. Expected YYYY-MM-DD');
    }

    if (startDate > endDate) {
      throw new Error('Start date must be before or equal to end date');
    }

    const entries = await this.dailyEntryRepository.getEntriesInRange(startDate, endDate);

    // Sort by date
    const sortedEntries = entries.sort((a, b) => a.date.localeCompare(b.date));

    return sortedEntries.map(entry => ({
      date: entry.date,
      weight: entry.goals.weight,
      waterIntake: entry.waterIntake,
      calories: entry.calorieEntries.reduce((sum, e) => sum + e.calories, 0),
      metrics: entry.metrics,
    }));
  }
}


