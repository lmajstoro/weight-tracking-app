import { UserProfile } from '@domain/entities/UserProfile';
import { IUserProfileRepository } from '@domain/repositories/IUserProfileRepository';
import { StorageService } from '../storage/StorageService';
import { STORAGE_KEYS } from '../storage/StorageKeys';

export class UserProfileRepository implements IUserProfileRepository {
  constructor(private storage: StorageService) {}

  async getProfile(): Promise<UserProfile | null> {
    return await this.storage.get<UserProfile>(STORAGE_KEYS.USER_PROFILE);
  }

  async saveProfile(profile: UserProfile): Promise<void> {
    await this.storage.set(STORAGE_KEYS.USER_PROFILE, profile);
  }

  async deleteProfile(): Promise<void> {
    await this.storage.delete(STORAGE_KEYS.USER_PROFILE);
  }
}

