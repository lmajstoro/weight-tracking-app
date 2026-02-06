import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Colors } from '@shared/constants/colors';
import { DailyEntry } from '@domain/entities/DailyEntry';
import { MetricType, METRIC_LABELS, METRIC_UNITS } from '@domain/constants/Metrics';
import { getTotalMetric } from '@domain/entities/DailyEntry';

interface MetricChartProps {
  entry: DailyEntry;
  metric: MetricType;
}

const SIZE = 80; // Increased from 50
const STROKE_WIDTH = 8;
const RADIUS = (SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

// Calculate default goal for a metric based on calorie goal
function getMetricGoal(metric: MetricType, calorieGoal: number, weight: number): number {
  switch (metric) {
    case 'protein':
      // ~30% of calories from protein, 4 cal/g
      return Math.round((calorieGoal * 0.3) / 4);
    case 'carbs':
      // ~40% of calories from carbs, 4 cal/g
      return Math.round((calorieGoal * 0.4) / 4);
    case 'fats':
      // ~30% of calories from fats, 9 cal/g
      return Math.round((calorieGoal * 0.3) / 9);
    case 'fiber':
      // Default 25g, or ~14g per 1000 calories
      return Math.round((calorieGoal / 1000) * 14);
    default:
      return 100;
  }
}

export function MetricChart({ entry, metric }: MetricChartProps) {
  const currentValue = getTotalMetric(entry, metric);
  const goal = getMetricGoal(metric, entry.goals.calorieGoal, entry.goals.weight);
  const progress = goal > 0 ? Math.min(currentValue / goal, 1) : 0;
  const strokeDashoffset = CIRCUMFERENCE * (1 - progress);
  const percentage = Math.round(progress * 100);

  return (
    <View style={styles.container}>
      <View style={styles.chartContainer}>
        <Svg width={SIZE} height={SIZE} style={styles.svg}>
          {/* Background circle */}
          <Circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            stroke={Colors.powderBlue}
            strokeWidth={STROKE_WIDTH}
            fill="none"
          />
          {/* Progress circle */}
          <Circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            stroke={Colors.primary}
            strokeWidth={STROKE_WIDTH}
            fill="none"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
          />
        </Svg>
        <View style={styles.centerContent}>
          <Text style={styles.percentage}>{percentage}%</Text>
        </View>
      </View>
      <Text style={styles.amount}>
        {Math.round(currentValue)} / {goal} {METRIC_UNITS[metric]}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  chartContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  svg: {
    position: 'absolute',
  },
  centerContent: {
    width: SIZE,
    height: SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  percentage: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.text,
  },
  amount: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 5,
  },
});

