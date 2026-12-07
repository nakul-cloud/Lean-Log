import React, { useCallback, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect, useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react-native';

import { MEAL_SLOTS, type MealSlot } from '../../config/constants';
import { APP_STRINGS } from '../../config/strings';
import { THEME } from '../../config/theme';
import { foodController } from '../../controllers/foodController';
import type { RootStackParamList } from '../../routes/types';
import type { MealTemplateDTO } from '../../services/nutritionService';
import { getTodayDateString } from '../../utils/dateUtils';

export function SavedMealsScreen(): React.ReactElement {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'SavedMeals'>>();
  const targetDate = route.params?.targetDate ?? getTodayDateString();
  const initialSlot: MealSlot = route.params?.targetSlot ?? 'lunch';

  const [templates, setTemplates] = useState<MealTemplateDTO[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<MealSlot>(initialSlot);

  const loadTemplates = useCallback(async () => {
    const res = await foodController.listMealTemplates();
    if (res.ok) {
      setTemplates(res.data);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      void loadTemplates();
    }, [loadTemplates])
  );

  const handleLogMeal = (meal: MealTemplateDTO): void => {
    const slotToUse = meal.defaultSlot ?? selectedSlot;
    Alert.alert(
      `Log "${meal.name}"`,
      `Add ${meal.items.length} ingredients (${meal.totalCalories} kcal, ${meal.totalProteinG}g P) to ${APP_STRINGS.labels.mealSlots[slotToUse]}?`,
      [
        { text: APP_STRINGS.food.cancel, style: 'cancel' },
        {
          text: APP_STRINGS.food.confirmAdd,
          onPress: () => {
            void foodController
              .logMealTemplateToSlot({
                templateId: meal.id,
                date: targetDate,
                mealSlot: slotToUse,
              })
              .then((res) => {
                if (res.ok) {
                  navigation.goBack();
                }
              });
          },
        },
      ]
    );
  };

  const handleDeleteMeal = (meal: MealTemplateDTO): void => {
    Alert.alert('Delete Meal Template', `Delete "${meal.name}"?`, [
      { text: APP_STRINGS.food.cancel, style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          void foodController.deleteMealTemplate(meal.id).then(() => loadTemplates());
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Pressable
            accessibilityLabel="Back"
            accessibilityRole="button"
            onPress={() => navigation.goBack()}
            style={styles.iconCircle}
          >
            <ArrowLeft size={18} color={THEME.colors.onSurface} />
          </Pressable>
          <Text style={styles.headerTitle}>{APP_STRINGS.food.savedMealsTitle}</Text>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('CreateMeal')}
          style={styles.createButton}
        >
          <Plus size={16} color={THEME.colors.onPrimary} />
          <Text style={styles.createButtonText}>New Meal</Text>
        </Pressable>
      </View>

      <View style={styles.slotBar}>
        {MEAL_SLOTS.map((slot) => {
          const selected = selectedSlot === slot;
          return (
            <Pressable
              key={slot}
              onPress={() => setSelectedSlot(slot)}
              style={[styles.slotChip, selected && styles.slotChipSelected]}
            >
              <Text style={[styles.slotChipText, selected && styles.slotChipTextSelected]}>
                {APP_STRINGS.labels.mealSlots[slot]}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <ScrollView contentContainerStyle={styles.listContent}>
        {templates.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>{APP_STRINGS.food.noMealTemplates}</Text>
          </View>
        ) : (
          templates.map((meal) => (
            <View key={meal.id} style={styles.mealCard}>
              <View style={styles.mealHeader}>
                <Pressable
                  onPress={() => navigation.navigate('CreateMeal', { templateId: meal.id })}
                  style={styles.flexOne}
                >
                  <Text style={styles.mealName}>{meal.name}</Text>
                  <Text style={styles.mealTotals}>
                    {meal.totalCalories} kcal • {meal.totalProteinG}g protein
                  </Text>
                </Pressable>

                <Pressable
                  accessibilityLabel={`Delete ${meal.name}`}
                  accessibilityRole="button"
                  hitSlop={8}
                  onPress={() => handleDeleteMeal(meal)}
                >
                  <Trash2 size={16} color={THEME.colors.onSurfaceMuted} />
                </Pressable>
              </View>

              <View style={styles.ingredientsList}>
                {meal.items.map((item) => (
                  <Text key={item.id} style={styles.ingredientLine}>
                    • {item.foodName}: {item.quantity} {item.servingUnit} ({item.calories} kcal,{' '}
                    {item.proteinG}g P)
                  </Text>
                ))}
              </View>

              <Pressable
                accessibilityRole="button"
                onPress={() => handleLogMeal(meal)}
                style={styles.logMealBtn}
              >
                <Text style={styles.logMealBtnText}>
                  Log to {APP_STRINGS.labels.mealSlots[meal.defaultSlot ?? selectedSlot]}
                </Text>
              </Pressable>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: THEME.spacing.pageMargin,
    paddingVertical: THEME.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: THEME.spacing.sm,
  },
  iconCircle: {
    width: 34,
    height: 34,
    borderRadius: THEME.radii.full,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    backgroundColor: THEME.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    ...THEME.typography.headlineMd,
    color: THEME.colors.onSurface,
  },
  createButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: THEME.spacing.xs,
    backgroundColor: THEME.colors.primary,
    borderRadius: THEME.radii.default,
    paddingHorizontal: THEME.spacing.md,
    paddingVertical: THEME.spacing.sm,
  },
  createButtonText: {
    ...THEME.typography.labelMd,
    color: THEME.colors.onPrimary,
  },
  slotBar: {
    flexDirection: 'row',
    paddingHorizontal: THEME.spacing.pageMargin,
    paddingTop: THEME.spacing.md,
    gap: THEME.spacing.xs,
  },
  slotChip: {
    flex: 1,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: THEME.colors.border,
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.full,
    paddingVertical: THEME.spacing.xs + 2,
  },
  slotChipSelected: {
    borderColor: THEME.colors.primary,
    backgroundColor: THEME.colors.primaryTint,
  },
  slotChipText: {
    ...THEME.typography.labelSm,
    color: THEME.colors.onSurfaceSubtle,
  },
  slotChipTextSelected: {
    color: THEME.colors.onPrimaryTint,
  },
  listContent: {
    padding: THEME.spacing.pageMargin,
    gap: THEME.spacing.md,
    paddingBottom: THEME.spacing.xl,
  },
  emptyCard: {
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    padding: THEME.spacing.lg,
  },
  emptyText: {
    ...THEME.typography.bodyMd,
    color: THEME.colors.onSurfaceMuted,
  },
  mealCard: {
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    padding: THEME.spacing.lg,
    gap: THEME.spacing.sm,
  },
  mealHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: THEME.spacing.sm,
  },
  flexOne: {
    flex: 1,
  },
  mealName: {
    ...THEME.typography.titleMd,
    color: THEME.colors.onSurface,
  },
  mealTotals: {
    ...THEME.typography.bodySm,
    ...THEME.tabularNums,
    color: THEME.colors.primary,
  },
  ingredientsList: {
    gap: 4,
    paddingVertical: THEME.spacing.xs,
  },
  ingredientLine: {
    ...THEME.typography.bodySm,
    ...THEME.tabularNums,
    color: THEME.colors.onSurfaceSubtle,
  },
  logMealBtn: {
    backgroundColor: THEME.colors.primary,
    borderRadius: THEME.radii.default,
    paddingVertical: THEME.spacing.sm + 2,
    alignItems: 'center',
  },
  logMealBtnText: {
    ...THEME.typography.labelMd,
    color: THEME.colors.onPrimary,
  },
});
