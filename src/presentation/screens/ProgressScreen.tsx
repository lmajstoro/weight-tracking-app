import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { BarChart, LineChart } from 'react-native-chart-kit';
import { GetProgressDataUseCase } from '@domain/useCases/GetProgressDataUseCase';
import { storageService } from '@data/storage/StorageService';
import { DailyEntryRepository } from '@data/repositories/DailyEntryRepository';
import { ProgressDataPoint } from '@domain/useCases/GetProgressDataUseCase';
import { getMonthRange } from '@shared/utils/dateUtils';
import { Colors } from '@shared/constants/colors';

type ChartType = 'weight' | 'water' | 'calories';

const screenWidth = Dimensions.get('window').width;

export function ProgressScreen() {
  const [selectedChart, setSelectedChart] = useState<ChartType>('weight');
  const [progressData, setProgressData] = useState<ProgressDataPoint[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [goals, setGoals] = useState<{ calorieGoal: number; waterGoal: number; weight: number } | null>(null);

  useEffect(() => {
    loadProgressData();
  }, []);

  // Refresh when screen comes into focus (e.g., when navigating back from Dashboard)
  useFocusEffect(
    React.useCallback(() => {
      loadProgressData();
    }, [])
  );


  // Convert hex to RGB for chart library
  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
      : '61, 90, 128'; // fallback to dusk-blue
  };

  const loadProgressData = async () => {
    try {
      setIsLoading(true);
      const dailyEntryRepo = new DailyEntryRepository(storageService);
      const getProgressDataUseCase = new GetProgressDataUseCase(dailyEntryRepo);

      // Load last 30 days of data
      const monthRange = getMonthRange();
      const data = await getProgressDataUseCase.execute(monthRange.startDate, monthRange.endDate);
      setProgressData(data);
      
      // Get goals from first entry if available
      if (data.length > 0) {
        const firstEntry = await dailyEntryRepo.getEntryByDate(data[0].date);
        if (firstEntry) {
          setGoals({
            calorieGoal: firstEntry.goals.calorieGoal,
            waterGoal: firstEntry.goals.waterGoal,
            weight: firstEntry.goals.weight,
          });
        }
      }
    } catch (error) {
      console.error('Error loading progress data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const chartConfig = {
    backgroundColor: Colors.surface,
    backgroundGradientFrom: Colors.surface,
    backgroundGradientTo: Colors.surface,
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(${hexToRgb(Colors.primary)}, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(${hexToRgb(Colors.text)}, ${opacity})`,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: '6',
      strokeWidth: '2',
      stroke: Colors.primary,
    },
    propsForBackgroundLines: {
      strokeDasharray: '5,5',
      stroke: `rgba(${hexToRgb(Colors.border)}, 0.3)`,
      strokeWidth: 1,
    },
  };

  const renderWeightChart = () => {
    if (progressData.length === 0) return null;

    const labels = progressData.map(d => {
      const date = new Date(d.date);
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${month}-${day}`;
    });
    const data = progressData.map(d => d.weight);
    const chartWidth = Math.max(screenWidth - 60, labels.length * 60);
    
    // Calculate Y-axis values for fixed labels
    const minValue = Math.min(...data);
    const maxValue = Math.max(...data);
    const range = maxValue - minValue || 1;
    const yAxisSteps = 5;
    const step = range / (yAxisSteps - 1);
    const yAxisLabels: number[] = [];
    for (let i = 0; i < yAxisSteps; i++) {
      yAxisLabels.push(Math.round((maxValue - step * i) * 10) / 10);
    }

    return (
      <View style={styles.chartContainer}>
        <Text style={styles.chartTitle}>Weight (kg)</Text>
        <View style={styles.chartWrapper}>
          <View style={styles.yAxisContainer}>
            {yAxisLabels.map((value, index) => (
              <Text key={index} style={styles.yAxisLabel}>
                {value.toFixed(1)}
              </Text>
            ))}
          </View>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.chartScrollView}
          >
            <LineChart
              data={{
                labels,
                datasets: [{ data }],
              }}
              width={chartWidth}
              height={220}
              chartConfig={{
                ...chartConfig,
                formatYLabel: () => '', // Hide built-in Y-axis labels
                labelColor: (opacity = 1) => `rgba(${hexToRgb(Colors.text)}, ${opacity})`, // Show X-axis labels (dates)
                propsForBackgroundLines: {
                  ...chartConfig.propsForBackgroundLines,
                },
              }}
              style={[styles.chart, { marginLeft: -50 }]} // Negative margin to hide Y-axis labels
              bezier
              withDots
              withShadow={false}
              withVerticalLines={false}
              withHorizontalLines={true}
              withInnerLines={true}
              yAxisLabel=""
              yAxisSuffix=""
              yLabelsOffset={-1000} // Move Y-axis labels far off-screen
              xLabelsOffset={10} // Offset X-axis labels (dates) down
              segments={4} // Show more X-axis labels
            />
          </ScrollView>
        </View>
      </View>
    );
  };

  const renderWaterChart = () => {
    if (progressData.length === 0) return null;

    const labels = progressData.map(d => {
      const date = new Date(d.date);
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${month}-${day}`;
    });
    const data = progressData.map(d => d.waterIntake);
    const chartWidth = Math.max(screenWidth - 60, labels.length * 60);
    const targetWater = goals?.waterGoal || 2000;

    // Calculate Y-axis values for fixed labels
    const minValue = 0;
    const maxValue = Math.max(...data, targetWater) * 1.1;
    const range = maxValue - minValue || 1;
    const yAxisSteps = 5;
    const step = range / (yAxisSteps - 1);
    const yAxisLabels: number[] = [];
    for (let i = 0; i < yAxisSteps; i++) {
      yAxisLabels.push(Math.round(maxValue - step * i));
    }

    // Create bar colors based on threshold (red if below target)
    const barColors = data.map(value => {
      return value < targetWater 
        ? `rgba(${hexToRgb(Colors.error)}, 1)` 
        : `rgba(${hexToRgb(Colors.primary)}, 1)`;
    });

    return (
      <View style={styles.chartContainer}>
        <Text style={styles.chartTitle}>Water (ml)</Text>
        <View style={styles.chartWrapper}>
          <View style={styles.yAxisContainer}>
            {yAxisLabels.map((value, index) => (
              <Text key={index} style={styles.yAxisLabel}>
                {value}
              </Text>
            ))}
          </View>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.chartScrollView}
            contentContainerStyle={{ paddingLeft: 0 }}
          >
            <BarChart
              data={{
                labels,
                datasets: [{ data }],
              }}
              width={chartWidth + 50}
              height={220}
              chartConfig={{
                ...chartConfig,
                formatYLabel: () => '', // Hide built-in Y-axis labels
              }}
              style={[styles.chart, { marginLeft: -50 }]}
              showValuesOnTopOfBars
              barColors={barColors}
              yAxisLabel=""
              yAxisSuffix=""
            />
          </ScrollView>
        </View>
      </View>
    );
  };

  const renderCaloriesChart = () => {
    if (progressData.length === 0) return null;

    const labels = progressData.map(d => {
      const date = new Date(d.date);
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${month}-${day}`;
    });
    const data = progressData.map(d => d.calories);
    const chartWidth = Math.max(screenWidth - 60, labels.length * 60);
    const targetCalories = goals?.calorieGoal || 2000;

    // Calculate Y-axis values for fixed labels
    const minValue = 0;
    const maxValue = Math.max(...data, targetCalories) * 1.1;
    const range = maxValue - minValue || 1;
    const yAxisSteps = 5;
    const step = range / (yAxisSteps - 1);
    const yAxisLabels: number[] = [];
    for (let i = 0; i < yAxisSteps; i++) {
      yAxisLabels.push(Math.round(maxValue - step * i));
    }

    // Create bar colors based on threshold (red if above target)
    const barColors = data.map(value => {
      return value > targetCalories 
        ? `rgba(${hexToRgb(Colors.error)}, 1)` 
        : `rgba(${hexToRgb(Colors.primary)}, 1)`;
    });

    return (
      <View style={styles.chartContainer}>
        <Text style={styles.chartTitle}>Calories (kcal)</Text>
        <View style={styles.chartWrapper}>
          <View style={styles.yAxisContainer}>
            {yAxisLabels.map((value, index) => (
              <Text key={index} style={styles.yAxisLabel}>
                {value}
              </Text>
            ))}
          </View>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.chartScrollView}
            contentContainerStyle={{ paddingLeft: 0 }}
          >
            <BarChart
              data={{
                labels,
                datasets: [{ data }],
              }}
              width={chartWidth + 50}
              height={220}
              chartConfig={{
                ...chartConfig,
                formatYLabel: () => '', // Hide built-in Y-axis labels
              }}
              style={[styles.chart, { marginLeft: -50 }]}
              showValuesOnTopOfBars
              barColors={barColors}
              yAxisLabel=""
              yAxisSuffix=""
            />
          </ScrollView>
        </View>
      </View>
    );
  };


  const renderSelectedChart = () => {
    switch (selectedChart) {
      case 'weight':
        return renderWeightChart();
      case 'water':
        return renderWaterChart();
      case 'calories':
        return renderCaloriesChart();
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <View style={styles.tabSelector}>
        <TouchableOpacity
          style={[styles.tabButton, selectedChart === 'weight' && styles.tabButtonActive]}
          onPress={() => setSelectedChart('weight')}
        >
          <Text style={[styles.tabButtonText, selectedChart === 'weight' && styles.tabButtonTextActive]}>
            Weight
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, selectedChart === 'water' && styles.tabButtonActive]}
          onPress={() => setSelectedChart('water')}
        >
          <Text style={[styles.tabButtonText, selectedChart === 'water' && styles.tabButtonTextActive]}>
            Water
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, selectedChart === 'calories' && styles.tabButtonActive]}
          onPress={() => setSelectedChart('calories')}
        >
          <Text style={[styles.tabButtonText, selectedChart === 'calories' && styles.tabButtonTextActive]}>
            Calories
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
      >
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <Text>Loading...</Text>
          </View>
        ) : progressData.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No data available</Text>
          </View>
        ) : (
          <View style={styles.chartsContainer}>
            {renderSelectedChart()}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  tabSelector: {
    flexDirection: 'row',
    padding: 20,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  tabButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    marginRight: 10,
  },
  tabButtonActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  tabButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  tabButtonTextActive: {
    color: Colors.surface,
  },
  loadingContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
  chartsContainer: {
    padding: 20,
  },
  chartContainer: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: Colors.text,
  },
  chartWrapper: {
    flexDirection: 'row',
    position: 'relative',
  },
  yAxisContainer: {
    width: 50,
    justifyContent: 'space-between',
    paddingBottom: 40,
    paddingTop: 20,
    alignItems: 'flex-end',
    paddingRight: 8,
  },
  yAxisLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    height: 36,
    textAlign: 'right',
  },
  chartScrollView: {
    flex: 1,
    overflow: 'hidden',
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
});

