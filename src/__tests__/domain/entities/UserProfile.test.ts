import { UserProfile, validateUserProfile, createDefaultUserProfile } from '@domain/entities/UserProfile';

describe('UserProfile', () => {
  describe('validateUserProfile', () => {
    it('should validate a correct profile', () => {
      const profile: UserProfile = {
        currentWeight: 70,
        targetWeight: 65,
        dailyCalorieGoal: 2000,
        dailyWaterGoal: 2000,
        enabledMetrics: [],
      };

      expect(validateUserProfile(profile)).toBe(true);
    });

    it('should reject profile with invalid weight', () => {
      const profile: UserProfile = {
        currentWeight: -10,
        targetWeight: 65,
        dailyCalorieGoal: 2000,
        dailyWaterGoal: 2000,
        enabledMetrics: [],
      };

      expect(validateUserProfile(profile)).toBe(false);
    });

    it('should reject profile with invalid calorie goal', () => {
      const profile: UserProfile = {
        currentWeight: 70,
        targetWeight: 65,
        dailyCalorieGoal: 0,
        dailyWaterGoal: 2000,
        enabledMetrics: [],
      };

      expect(validateUserProfile(profile)).toBe(false);
    });

    it('should reject profile with invalid water goal', () => {
      const profile: UserProfile = {
        currentWeight: 70,
        targetWeight: 65,
        dailyCalorieGoal: 2000,
        dailyWaterGoal: -100,
        enabledMetrics: [],
      };

      expect(validateUserProfile(profile)).toBe(false);
    });
  });

  describe('createDefaultUserProfile', () => {
    it('should create a valid default profile', () => {
      const profile = createDefaultUserProfile();
      expect(validateUserProfile(profile)).toBe(true);
      expect(profile.currentWeight).toBe(70);
      expect(profile.targetWeight).toBe(70);
      expect(profile.dailyCalorieGoal).toBe(2000);
      expect(profile.dailyWaterGoal).toBe(2000);
      expect(profile.enabledMetrics).toEqual([]);
    });
  });
});


