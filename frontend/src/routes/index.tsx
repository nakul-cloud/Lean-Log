import React, { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { THEME } from '../config/theme';
import { settingsController } from '../controllers/settingsController';
import { CreateFoodScreen } from '../screens/food/CreateFoodScreen';
import { CreateMealScreen } from '../screens/food/CreateMealScreen';
import { SavedFoodsScreen } from '../screens/food/SavedFoodsScreen';
import { SavedMealsScreen } from '../screens/food/SavedMealsScreen';
import { OnboardingScreen } from '../screens/onboarding/OnboardingScreen';
import { SettingsScreen } from '../screens/settings/SettingsScreen';
import { useAppStore } from '../store/useAppStore';
import { TabNavigator } from './tabNavigator';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

/**
 * Root navigation container gated by onboarding completion status.
 */
export function AppNavigator(): React.ReactElement {
  const isBootstrapped = useAppStore((state) => state.isBootstrapped);
  const onboardingComplete = useAppStore((state) => state.onboardingComplete);

  useEffect(() => {
    void settingsController.bootstrapAppState();
  }, []);

  if (!isBootstrapped) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={THEME.colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!onboardingComplete ? (
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        ) : (
          <>
            <Stack.Screen name="MainTabs" component={TabNavigator} />
            <Stack.Screen name="Settings" component={SettingsScreen} />
            <Stack.Screen name="SavedFoods" component={SavedFoodsScreen} />
            <Stack.Screen name="CreateFood" component={CreateFoodScreen} />
            <Stack.Screen name="SavedMeals" component={SavedMealsScreen} />
            <Stack.Screen name="CreateMeal" component={CreateMealScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: THEME.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
