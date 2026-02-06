import { DailyEntry } from '../entities/DailyEntry';

export interface IDailyEntryRepository {
  getEntryByDate(date: string): Promise<DailyEntry | null>;
  getAllEntries(): Promise<DailyEntry[]>;
  saveEntry(entry: DailyEntry): Promise<void>;
  deleteEntry(date: string): Promise<void>;
  getEntriesInRange(startDate: string, endDate: string): Promise<DailyEntry[]>;
}


