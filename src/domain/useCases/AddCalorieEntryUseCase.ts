import { v4 as uuidv4 } from 'uuid';
import { CalorieEntry, validateCalorieEntry } from '../entities/CalorieEntry';
import { IDailyEntryRepository } from '../repositories/IDailyEntryRepository';
import { GetDailyEntryUseCase } from './GetDailyEntryUseCase';
import { MetricType } from '../constants/Metrics';
import { getTotalMetric } from '../entities/DailyEntry';

export class AddCalorieEntryUseCase {
  constructor(
    private dailyEntryRepository: IDailyEntryRepository,
    private getDailyEntryUseCase: GetDailyEntryUseCase
  ) {}

  async execute(
    date: string,
    foodName: string,
    calories: number,
    metrics: Partial<Record<MetricType, number>>
  ): Promise<CalorieEntry> {
    const entry = await this.getDailyEntryUseCase.execute(date);

    const calorieEntry: CalorieEntry = {
      id: uuidv4(),
      foodName: foodName.trim(),
      calories,
      metrics,
    };

    if (!validateCalorieEntry(calorieEntry)) {
      throw new Error('Invalid calorie entry data');
    }

    // Add to entry
    const updatedEntry = {
      ...entry,
      calorieEntries: [...entry.calorieEntries, calorieEntry],
      // Update aggregated metrics
      metrics: this.updateAggregatedMetrics(entry, calorieEntry),
    };

    await this.dailyEntryRepository.saveEntry(updatedEntry);

    return calorieEntry;
  }

  private updateAggregatedMetrics(
    entry: { metrics: Partial<Record<MetricType, number>> },
    newEntry: CalorieEntry
  ): Partial<Record<MetricType, number>> {
    const updated = { ...entry.metrics };
    
    Object.keys(newEntry.metrics).forEach((key) => {
      const metric = key as MetricType;
      const currentValue = updated[metric] || 0;
      const newValue = newEntry.metrics[metric] || 0;
      updated[metric] = currentValue + newValue;
    });

    return updated;
  }
}


