import { MetricsService } from '@domain/services/MetricsService';
import { MetricType } from '@domain/constants/Metrics';

describe('MetricsService', () => {
  let service: MetricsService;

  beforeEach(() => {
    service = new MetricsService();
  });

  describe('getAllMetrics', () => {
    it('should return all available metrics', () => {
      const metrics = service.getAllMetrics();
      expect(metrics).toContain('protein');
      expect(metrics).toContain('fats');
      expect(metrics).toContain('carbs');
      expect(metrics).toContain('fiber');
    });
  });

  describe('getMetricLabel', () => {
    it('should return correct label for each metric', () => {
      expect(service.getMetricLabel('protein')).toBe('Protein');
      expect(service.getMetricLabel('fats')).toBe('Fats');
      expect(service.getMetricLabel('carbs')).toBe('Carbohydrates');
      expect(service.getMetricLabel('fiber')).toBe('Fiber');
    });
  });

  describe('getMetricUnit', () => {
    it('should return correct unit for each metric', () => {
      expect(service.getMetricUnit('protein')).toBe('g');
      expect(service.getMetricUnit('fats')).toBe('g');
      expect(service.getMetricUnit('carbs')).toBe('g');
      expect(service.getMetricUnit('fiber')).toBe('g');
    });
  });

  describe('isMetricEnabled', () => {
    it('should return true if metric is enabled', () => {
      const enabledMetrics: MetricType[] = ['protein', 'fats'];
      expect(service.isMetricEnabled('protein', enabledMetrics)).toBe(true);
      expect(service.isMetricEnabled('fats', enabledMetrics)).toBe(true);
    });

    it('should return false if metric is not enabled', () => {
      const enabledMetrics: MetricType[] = ['protein'];
      expect(service.isMetricEnabled('fats', enabledMetrics)).toBe(false);
    });
  });

  describe('validateMetricValue', () => {
    it('should accept valid positive numbers', () => {
      expect(service.validateMetricValue(0)).toBe(true);
      expect(service.validateMetricValue(100)).toBe(true);
      expect(service.validateMetricValue(50.5)).toBe(true);
    });

    it('should reject negative numbers', () => {
      expect(service.validateMetricValue(-10)).toBe(false);
    });

    it('should reject NaN', () => {
      expect(service.validateMetricValue(NaN)).toBe(false);
    });

    it('should reject Infinity', () => {
      expect(service.validateMetricValue(Infinity)).toBe(false);
      expect(service.validateMetricValue(-Infinity)).toBe(false);
    });
  });
});


