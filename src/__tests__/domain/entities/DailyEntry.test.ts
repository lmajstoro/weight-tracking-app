import { DailyEntry, validateDailyEntry, getTotalCalories, getTotalMetric } from '@domain/entities/DailyEntry';
import { CalorieEntry } from '@domain/entities/CalorieEntry';

describe('DailyEntry', () => {
  const createMockEntry = (overrides?: Partial<DailyEntry>): DailyEntry => ({
    date: '2024-01-01',
    goals: {
      calorieGoal: 2000,
      waterGoal: 2000,
      weight: 70,
    },
    waterIntake: 0,
    calorieEntries: [],
    metrics: {},
    ...overrides,
  });

  describe('validateDailyEntry', () => {
    it('should validate a correct entry', () => {
      const entry = createMockEntry();
      expect(validateDailyEntry(entry)).toBe(true);
    });

    it('should reject entry with invalid date format', () => {
      const entry = createMockEntry({ date: '01-01-2024' });
      expect(validateDailyEntry(entry)).toBe(false);
    });

    it('should reject entry with negative water intake', () => {
      const entry = createMockEntry({ waterIntake: -100 });
      expect(validateDailyEntry(entry)).toBe(false);
    });
  });

  describe('getTotalCalories', () => {
    it('should return 0 for empty entries', () => {
      const entry = createMockEntry();
      expect(getTotalCalories(entry)).toBe(0);
    });

    it('should sum calories from all entries', () => {
      const calorieEntries: CalorieEntry[] = [
        { id: '1', foodName: 'Apple', calories: 100, metrics: {} },
        { id: '2', foodName: 'Banana', calories: 150, metrics: {} },
        { id: '3', foodName: 'Orange', calories: 50, metrics: {} },
      ];
      const entry = createMockEntry({ calorieEntries });
      expect(getTotalCalories(entry)).toBe(300);
    });
  });

  describe('getTotalMetric', () => {
    it('should return 0 for metric not in entries', () => {
      const entry = createMockEntry();
      expect(getTotalMetric(entry, 'protein')).toBe(0);
    });

    it('should sum metric values from all entries', () => {
      const calorieEntries: CalorieEntry[] = [
        { id: '1', foodName: 'Chicken', calories: 200, metrics: { protein: 30 } },
        { id: '2', foodName: 'Eggs', calories: 150, metrics: { protein: 12 } },
      ];
      const entry = createMockEntry({ calorieEntries });
      expect(getTotalMetric(entry, 'protein')).toBe(42);
    });
  });
});

