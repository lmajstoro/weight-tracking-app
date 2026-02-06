import { IDailyEntryRepository } from '../repositories/IDailyEntryRepository';
import { GetDailyEntryUseCase } from './GetDailyEntryUseCase';
import { MetricType } from '../constants/Metrics';

export class DeleteCalorieEntryUseCase {
  constructor(
    private dailyEntryRepository: IDailyEntryRepository,
    private getDailyEntryUseCase: GetDailyEntryUseCase
  ) {}

  async execute(date: string, entryId: string): Promise<void> {
    const entry = await this.getDailyEntryUseCase.execute(date);

    const entryIndex = entry.calorieEntries.findIndex(e => e.id === entryId);
    if (entryIndex === -1) {
      throw new Error(`Calorie entry with id ${entryId} not found`);
    }

    // Remove entry
    const updatedEntries = entry.calorieEntries.filter(e => e.id !== entryId);

    // Recalculate aggregated metrics
    const updatedMetrics = this.recalculateAggregatedMetrics(updatedEntries);

    const updatedEntry = {
      ...entry,
      calorieEntries: updatedEntries,
      metrics: updatedMetrics,
    };

    await this.dailyEntryRepository.saveEntry(updatedEntry);
  }

  private recalculateAggregatedMetrics(
    entries: import('../entities/CalorieEntry').CalorieEntry[]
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

