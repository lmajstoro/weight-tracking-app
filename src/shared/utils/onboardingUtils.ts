import { StorageService } from '@data/storage/StorageService';
import { STORAGE_KEYS } from '@data/storage/StorageKeys';

export async function isOnboardingCompleted(storage: StorageService): Promise<boolean> {
  return (await storage.get<boolean>(STORAGE_KEYS.ONBOARDING_COMPLETED)) === true;
}

export async function setOnboardingCompleted(storage: StorageService, completed: boolean): Promise<void> {
  await storage.set(STORAGE_KEYS.ONBOARDING_COMPLETED, completed);
}

