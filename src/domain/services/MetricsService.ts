import { MetricType, ALL_METRICS, METRIC_LABELS, METRIC_UNITS } from '../constants/Metrics';

export class MetricsService {
  /**
   * Get all available predefined metrics
   */
  getAllMetrics(): MetricType[] {
    return [...ALL_METRICS];
  }

  /**
   * Get display label for a metric
   */
  getMetricLabel(metric: MetricType): string {
    return METRIC_LABELS[metric];
  }

  /**
   * Get unit for a metric
   */
  getMetricUnit(metric: MetricType): string {
    return METRIC_UNITS[metric];
  }

  /**
   * Validate that a metric is enabled
   */
  isMetricEnabled(metric: MetricType, enabledMetrics: MetricType[]): boolean {
    return enabledMetrics.includes(metric);
  }

  /**
   * Validate metric value
   */
  validateMetricValue(value: number): boolean {
    return value >= 0 && !isNaN(value) && isFinite(value);
  }
}


