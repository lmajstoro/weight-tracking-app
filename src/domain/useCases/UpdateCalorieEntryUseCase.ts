import { CalorieEntry, validateCalorieEntry } from '../entities/CalorieEntry';
import { IDailyEntryRepository } from '../repositories/IDailyEntryRepository';
import { GetDailyEntryUseCase } from './GetDailyEntryUseCase';
import { MetricType } from '../constants/Metrics';

export class UpdateCalorieEntryUseCase {
  constructor(
    private dailyEntryRepository: IDailyEntryRepository,
    private getDailyEntryUseCase: GetDailyEntryUseCase
  ) {}

  async execute(
    date: string,
    entryId: string,
    updates: {
      foodName?: string;
      calories?: number;
      metrics?: Partial<Record<MetricType, number>>;
    }
  ): Promise<CalorieEntry> {
    const entry = await this.getDailyEntryUseCase.execute(date);

    const entryIndex = entry.calorieEntries.findIndex(e => e.id === entryId);
    if (entryIndex === -1) {
      throw new Error(`Calorie entry with id ${entryId} not found`);
    }

    const existingEntry = entry.calorieEntries[entryIndex];
    const updatedEntry: CalorieEntry = {
      ...existingEntry,
      ...(updates.foodName !== undefined && { foodName: updates.foodName.trim() }),
      ...(updates.calories !== undefined && { calories: updates.calories }),
      ...(updates.metrics !== undefined && { metrics: updates.metrics }),
    };

    if (!validateCalorieEntry(updatedEntry)) {
      throw new Error('Invalid calorie entry data');
    }

    // Update entry in array
    const updatedEntries = [...entry.calorieEntries];
    updatedEntries[entryIndex] = updatedEntry;

    // Recalculate aggregated metrics
    const updatedMetrics = this.recalculateAggregatedMetrics(updatedEntries);

    const updatedDailyEntry = {
      ...entry,
      calorieEntries: updatedEntries,
      metrics: updatedMetrics,
    };

    await this.dailyEntryRepository.saveEntry(updatedDailyEntry);

    return updatedEntry;
  }

  private recalculateAggregatedMetrics(
    entries: CalorieEntry[]
  ): Partial<Record<MetricType, number>> {
    const aggregated: Partial<Record<MetricType, number>> = {};

    entries.forEach(entry => {
      Object.keys(entry.metrics).forEach((key) => {
        const metric = key as MetricType;
        const value = entry.metrics[metric] || 0;
        aggregated[metric] = (aggregated[metric] || 0) + value;
      });
    });

    return aggregated;
  }
}


