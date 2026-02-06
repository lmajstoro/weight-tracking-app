import {
  getTodayDate,
  formatDate,
  parseDate,
  isToday,
  getDateDaysAgo,
  getWeekRange,
  getMonthRange,
} from '@shared/utils/dateUtils';

describe('dateUtils', () => {
  describe('getTodayDate', () => {
    it('should return date in YYYY-MM-DD format', () => {
      const date = getTodayDate();
      expect(date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    });
  });

  describe('formatDate', () => {
    it('should format date correctly', () => {
      const date = new Date('2024-01-15T10:30:00');
      expect(formatDate(date)).toBe('2024-01-15');
    });
  });

  describe('parseDate', () => {
    it('should parse date string correctly', () => {
      const date = parseDate('2024-01-15');
      expect(date.getFullYear()).toBe(2024);
      expect(date.getMonth()).toBe(0); // January is 0
      expect(date.getDate()).toBe(15);
    });
  });

  describe('isToday', () => {
    it('should return true for today', () => {
      const today = getTodayDate();
      expect(isToday(today)).toBe(true);
    });

    it('should return false for other dates', () => {
      expect(isToday('2020-01-01')).toBe(false);
    });
  });

  describe('getDateDaysAgo', () => {
    it('should return correct date', () => {
      const date = getDateDaysAgo(7);
      expect(date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    });
  });

  describe('getWeekRange', () => {
    it('should return start and end dates', () => {
      const range = getWeekRange();
      expect(range.startDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(range.endDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(range.startDate <= range.endDate).toBe(true);
    });
  });

  describe('getMonthRange', () => {
    it('should return start and end dates', () => {
      const range = getMonthRange();
      expect(range.startDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(range.endDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(range.startDate <= range.endDate).toBe(true);
    });
  });
});


