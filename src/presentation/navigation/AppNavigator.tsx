import React, { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import { TabNavigator } from './TabNavigator';
import { OnboardingScreen } from '../screens/OnboardingScreen';
import { useAppStore } from '../stores/useAppStore';
import { isOnboardingCompleted } from '@shared/utils/onboardingUtils';
import { storageService } from '@data/storage/StorageService';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  const { isOnboardingCompleted: completed, setOnboardingCompleted, isInitialized, setInitialized } = useAppStore();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkOnboarding = async () => {
      const completed = await isOnboardingCompleted(storageService);
      setOnboardingCompleted(completed);
      setInitialized(true);
      setIsChecking(false);
    };

    checkOnboarding();
  }, [setOnboardingCompleted, setInitialized]);

  if (isChecking || !isInitialized) {
    return null; // Or a loading screen
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!completed ? (
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      ) : (
        <Stack.Screen name="Main" component={TabNavigator} />
      )}
    </Stack.Navigator>
  );
}

