import { CalorieEntry, validateCalorieEntry } from '@domain/entities/CalorieEntry';

describe('CalorieEntry', () => {
  describe('validateCalorieEntry', () => {
    it('should validate a correct entry', () => {
      const entry: CalorieEntry = {
        id: '123',
        foodName: 'Apple',
        calories: 100,
        metrics: {},
      };

      expect(validateCalorieEntry(entry)).toBe(true);
    });

    it('should reject entry with empty id', () => {
      const entry: CalorieEntry = {
        id: '',
        foodName: 'Apple',
        calories: 100,
        metrics: {},
      };

      expect(validateCalorieEntry(entry)).toBe(false);
    });

    it('should reject entry with empty food name', () => {
      const entry: CalorieEntry = {
        id: '123',
        foodName: '   ',
        calories: 100,
        metrics: {},
      };

      expect(validateCalorieEntry(entry)).toBe(false);
    });

    it('should reject entry with negative calories', () => {
      const entry: CalorieEntry = {
        id: '123',
        foodName: 'Apple',
        calories: -10,
        metrics: {},
      };

      expect(validateCalorieEntry(entry)).toBe(false);
    });

    it('should reject entry with negative metric values', () => {
      const entry: CalorieEntry = {
        id: '123',
        foodName: 'Apple',
        calories: 100,
        metrics: { protein: -5 },
      };

      expect(validateCalorieEntry(entry)).toBe(false);
    });

    it('should accept entry with valid metrics', () => {
      const entry: CalorieEntry = {
        id: '123',
        foodName: 'Chicken',
        calories: 200,
        metrics: { protein: 30, fats: 10 },
      };

      expect(validateCalorieEntry(entry)).toBe(true);
    });
  });
});


