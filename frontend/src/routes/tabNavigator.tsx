import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  CalendarDays,
  ClipboardCheck,
  Dumbbell,
  LineChart,
  Utensils,
} from 'lucide-react-native';

import { APP_STRINGS } from '../config/strings';
import { THEME } from '../config/theme';
import { FoodLogScreen } from '../screens/food/FoodLogScreen';
import { TodayScreen } from '../screens/home/TodayScreen';
import { ProgressScreen } from '../screens/progress/ProgressScreen';
import { PlanScreen } from '../screens/review/PlanScreen';
import { WorkoutScreen } from '../screens/train/WorkoutScreen';
import type { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

/**
 * Primary 5-tab bottom navigator matching the LeanLog Stitch design system.
 */
export function TabNavigator(): React.ReactElement {
  return (
    <Tab.Navigator
      initialRouteName="Today"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: THEME.colors.primary,
        tabBarInactiveTintColor: THEME.colors.onSurfaceMuted,
        tabBarStyle: {
          backgroundColor: THEME.colors.surface,
          borderTopColor: THEME.colors.border,
          borderTopWidth: 1,
          height: 62,
          paddingTop: 6,
          paddingBottom: 8,
        },
        tabBarLabelStyle: {
          ...THEME.typography.labelSm,
          letterSpacing: 0.2,
        },
      }}
    >
      <Tab.Screen
        name="Today"
        component={TodayScreen}
        options={{
          tabBarLabel: APP_STRINGS.tabs.today,
          tabBarIcon: ({ color, size }) => <CalendarDays size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="Food"
        component={FoodLogScreen}
        options={{
          tabBarLabel: APP_STRINGS.tabs.food,
          tabBarIcon: ({ color, size }) => <Utensils size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="Train"
        component={WorkoutScreen}
        options={{
          tabBarLabel: APP_STRINGS.tabs.train,
          tabBarIcon: ({ color, size }) => <Dumbbell size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="Progress"
        component={ProgressScreen}
        options={{
          tabBarLabel: APP_STRINGS.tabs.progress,
          tabBarIcon: ({ color, size }) => <LineChart size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="Plan"
        component={PlanScreen}
        options={{
          tabBarLabel: APP_STRINGS.tabs.plan,
          tabBarIcon: ({ color, size }) => <ClipboardCheck size={size} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
}
