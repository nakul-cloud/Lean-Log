import React, { useEffect, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react-native';

import { FormField } from '../../components/ui/FormField';
import { MEAL_SLOTS, type MealSlot } from '../../config/constants';
import { APP_STRINGS } from '../../config/strings';
import { THEME } from '../../config/theme';
import { foodController } from '../../controllers/foodController';
import type { RootStackParamList } from '../../routes/types';
import { nutritionService, type FoodDTO } from '../../services/nutritionService';

interface DraftMealItem {
  readonly foodId: string;
  readonly foodName: string;
  readonly servingUnit: string;
  readonly quantityText: string;
}

export function CreateMealScreen(): React.ReactElement {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'CreateMeal'>>();
  const editingTemplateId = route.params?.templateId;

  const [name, setName] = useState('');
  const [defaultSlot, setDefaultSlot] = useState<MealSlot>('lunch');
  const [items, setItems] = useState<DraftMealItem[]>([]);
  const [availableFoods, setAvailableFoods] = useState<FoodDTO[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    let active = true;
    void Promise.all([
      nutritionService.listFoods(),
      editingTemplateId ? nutritionService.listMealTemplates() : Promise.resolve([]),
    ]).then(([foods, templates]) => {
      if (!active) return;
      setAvailableFoods(foods);
      if (editingTemplateId) {
        const match = templates.find((t) => t.id === editingTemplateId);
        if (match) {
          setName(match.name);
          if (match.defaultSlot) setDefaultSlot(match.defaultSlot);
          setItems(
            match.items.map((i) => ({
              foodId: i.foodId,
              foodName: i.foodName,
              servingUnit: i.servingUnit,
              quantityText: String(i.quantity),
            }))
          );
        }
      }
    });

    return () => {
      active = false;
    };
  }, [editingTemplateId]);

  const handleAddIngredient = (food: FoodDTO): void => {
    setItems((prev) => [
      ...prev,
      {
        foodId: food.id,
        foodName: food.name,
        servingUnit: food.servingUnit,
        quantityText: String(food.baseQuantity),
      },
    ]);
    setErrorMessage(null);
  };

  const handleUpdateQty = (index: number, nextQty: string): void => {
    setItems((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, quantityText: nextQty } : item))
    );
  };

  const handleRemoveIngredient = (index: number): void => {
    setItems((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSave = async (): Promise<void> => {
    setIsSaving(true);
    setErrorMessage(null);

    const res = await foodController.saveMealTemplate({
      id: editingTemplateId,
      name,
      defaultSlot,
      items: items.map((i) => ({
        foodId: i.foodId,
        quantity: Number(i.quantityText),
      })),
    });

    setIsSaving(false);
    if (!res.ok) {
      setErrorMessage(res.error.message);
      return;
    }

    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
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
          <Text style={styles.headerTitle}>
            {editingTemplateId ? APP_STRINGS.food.editMealTitle : APP_STRINGS.food.createMealTitle}
          </Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          <FormField
            label="Meal Name"
            placeholder="e.g., Soy Bhurji Lunch"
            value={name}
            onChangeText={setName}
          />
          <Text style={styles.label}>Default Meal Slot</Text>
          <View style={styles.chipsRow}>
            {MEAL_SLOTS.map((slot) => {
              const selected = defaultSlot === slot;
              return (
                <Pressable
                  key={slot}
                  onPress={() => setDefaultSlot(slot)}
                  style={[styles.chip, selected && styles.chipSelected]}
                >
                  <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
                    {APP_STRINGS.labels.mealSlots[slot]}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Ingredients ({items.length})</Text>
          {items.map((item, idx) => (
            <View key={`${item.foodId}-${idx}`} style={styles.ingredientRow}>
              <View style={styles.flexOne}>
                <Text style={styles.foodTitle}>{item.foodName}</Text>
                <FormField
                  label={`Quantity (${item.servingUnit})`}
                  keyboardType="decimal-pad"
                  value={item.quantityText}
                  onChangeText={(text) => handleUpdateQty(idx, text)}
                />
              </View>
              <Pressable
                accessibilityRole="button"
                onPress={() => handleRemoveIngredient(idx)}
                style={styles.trashBtn}
              >
                <Trash2 size={16} color={THEME.colors.onSurfaceMuted} />
              </Pressable>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Add from Saved Foods</Text>
          {availableFoods.length === 0 ? (
            <Text style={styles.emptyText}>{APP_STRINGS.food.noSavedFoods}</Text>
          ) : (
            availableFoods.map((food) => (
              <Pressable
                key={food.id}
                accessibilityRole="button"
                onPress={() => handleAddIngredient(food)}
                style={styles.pickRow}
              >
                <View style={styles.flexOne}>
                  <Text style={styles.foodTitle}>{food.name}</Text>
                  <Text style={styles.foodMeta}>
                    {food.calories} kcal • {food.proteinG}g P per {food.baseQuantity} {food.servingUnit}
                  </Text>
                </View>
                <Plus size={18} color={THEME.colors.primary} />
              </Pressable>
            ))
          )}
        </View>

        {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          accessibilityRole="button"
          disabled={isSaving}
          onPress={() => void handleSave()}
          style={[styles.saveBtn, isSaving && styles.disabled]}
        >
          <Text style={styles.saveBtnText}>{APP_STRINGS.food.saveMealCta}</Text>
        </Pressable>
      </View>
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
  scrollContent: {
    padding: THEME.spacing.pageMargin,
    gap: THEME.spacing.md,
    paddingBottom: THEME.spacing.xl * 2,
  },
  card: {
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    padding: THEME.spacing.lg,
    gap: THEME.spacing.md,
  },
  label: {
    ...THEME.typography.labelMd,
    color: THEME.colors.onSurfaceMuted,
  },
  sectionTitle: {
    ...THEME.typography.titleMd,
    color: THEME.colors.onSurface,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: THEME.spacing.xs,
  },
  chip: {
    borderWidth: 1,
    borderColor: THEME.colors.border,
    backgroundColor: THEME.colors.background,
    borderRadius: THEME.radii.full,
    paddingHorizontal: THEME.spacing.md,
    paddingVertical: THEME.spacing.xs + 2,
  },
  chipSelected: {
    borderColor: THEME.colors.primary,
    backgroundColor: THEME.colors.primaryTint,
  },
  chipText: {
    ...THEME.typography.labelMd,
    color: THEME.colors.onSurfaceSubtle,
  },
  chipTextSelected: {
    color: THEME.colors.onPrimaryTint,
    fontWeight: '600',
  },
  ingredientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: THEME.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
    paddingBottom: THEME.spacing.sm,
  },
  trashBtn: {
    padding: THEME.spacing.sm,
  },
  pickRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: THEME.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
  },
  flexOne: {
    flex: 1,
  },
  foodTitle: {
    ...THEME.typography.titleSm,
    color: THEME.colors.onSurface,
  },
  foodMeta: {
    ...THEME.typography.bodySm,
    ...THEME.tabularNums,
    color: THEME.colors.onSurfaceMuted,
  },
  emptyText: {
    ...THEME.typography.bodyMd,
    color: THEME.colors.onSurfaceMuted,
  },
  errorText: {
    ...THEME.typography.bodySm,
    color: THEME.colors.danger,
    backgroundColor: THEME.colors.dangerBg,
    padding: THEME.spacing.md,
    borderRadius: THEME.radii.default,
  },
  footer: {
    padding: THEME.spacing.pageMargin,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.border,
    backgroundColor: THEME.colors.surface,
  },
  saveBtn: {
    backgroundColor: THEME.colors.primary,
    borderRadius: THEME.radii.default,
    paddingVertical: THEME.spacing.md,
    alignItems: 'center',
  },
  saveBtnText: {
    ...THEME.typography.labelLg,
    color: THEME.colors.onPrimary,
  },
  disabled: {
    opacity: 0.6,
  },
});
