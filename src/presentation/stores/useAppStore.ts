import { create } from 'zustand';

interface AppState {
  isOnboardingCompleted: boolean;
  setOnboardingCompleted: (completed: boolean) => void;
  isInitialized: boolean;
  setInitialized: (initialized: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  isOnboardingCompleted: false,
  setOnboardingCompleted: (completed) => set({ isOnboardingCompleted: completed }),
  isInitialized: false,
  setInitialized: (initialized) => set({ isInitialized: initialized }),
}));


