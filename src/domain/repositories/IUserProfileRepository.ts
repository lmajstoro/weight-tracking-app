import { UserProfile } from '../entities/UserProfile';

export interface IUserProfileRepository {
  getProfile(): Promise<UserProfile | null>;
  saveProfile(profile: UserProfile): Promise<void>;
  deleteProfile(): Promise<void>;
}


