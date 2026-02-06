export type MetricType = 'protein' | 'fats' | 'carbs' | 'fiber';

export const ALL_METRICS: MetricType[] = ['protein', 'fats', 'carbs', 'fiber'];

export const METRIC_LABELS: Record<MetricType, string> = {
  protein: 'Protein',
  fats: 'Fats',
  carbs: 'Carbohydrates',
  fiber: 'Fiber',
};

export const METRIC_UNITS: Record<MetricType, string> = {
  protein: 'g',
  fats: 'g',
  carbs: 'g',
  fiber: 'g',
};


