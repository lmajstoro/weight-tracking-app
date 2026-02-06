import { create } from 'zustand';
import { DailyEntry } from '@domain/entities/DailyEntry';

interface DailyEntryState {
  currentEntry: DailyEntry | null;
  setCurrentEntry: (entry: DailyEntry | null) => void;
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
}

export const useDailyEntryStore = create<DailyEntryState>((set) => ({
  currentEntry: null,
  setCurrentEntry: (entry) => set({ currentEntry: entry }),
  isLoading: false,
  setLoading: (loading) => set({ isLoading: loading }),
}));


