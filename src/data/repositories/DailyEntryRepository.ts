import { DailyEntry } from '@domain/entities/DailyEntry';
import { IDailyEntryRepository } from '@domain/repositories/IDailyEntryRepository';
import { StorageService } from '../storage/StorageService';
import { STORAGE_KEYS } from '../storage/StorageKeys';

export class DailyEntryRepository implements IDailyEntryRepository {
  constructor(private storage: StorageService) {}

  async getEntryByDate(date: string): Promise<DailyEntry | null> {
    const entries = await this.getAllEntries();
    return entries.find(e => e.date === date) || null;
  }

  async getAllEntries(): Promise<DailyEntry[]> {
    const entries = await this.storage.get<DailyEntry[]>(STORAGE_KEYS.DAILY_ENTRIES);
    return entries || [];
  }

  async saveEntry(entry: DailyEntry): Promise<void> {
    const entries = await this.getAllEntries();
    const index = entries.findIndex(e => e.date === entry.date);
    
    if (index >= 0) {
      entries[index] = entry;
    } else {
      entries.push(entry);
    }

    // Sort by date (newest first)
    entries.sort((a, b) => b.date.localeCompare(a.date));
    
    await this.storage.set(STORAGE_KEYS.DAILY_ENTRIES, entries);
  }

  async deleteEntry(date: string): Promise<void> {
    const entries = await this.getAllEntries();
    const filtered = entries.filter(e => e.date !== date);
    await this.storage.set(STORAGE_KEYS.DAILY_ENTRIES, filtered);
  }

  async getEntriesInRange(startDate: string, endDate: string): Promise<DailyEntry[]> {
    const entries = await this.getAllEntries();
    return entries.filter(
      entry => entry.date >= startDate && entry.date <= endDate
    );
  }
}

