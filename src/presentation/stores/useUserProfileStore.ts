import { create } from 'zustand';
import { UserProfile } from '@domain/entities/UserProfile';

interface UserProfileState {
  profile: UserProfile | null;
  setProfile: (profile: UserProfile | null) => void;
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
}

export const useUserProfileStore = create<UserProfileState>((set) => ({
  profile: null,
  setProfile: (profile) => set({ profile }),
  isLoading: false,
  setLoading: (loading) => set({ isLoading: loading }),
}));


