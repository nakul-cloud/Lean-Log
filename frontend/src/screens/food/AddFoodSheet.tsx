import React, { useEffect, useMemo, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, Star, X } from 'lucide-react-native';

import { FormField } from '../../components/ui/FormField';
import { SERVING_UNITS, type MealSlot } from '../../config/constants';
import { APP_STRINGS } from '../../config/strings';
import { THEME } from '../../config/theme';
import { foodController } from '../../controllers/foodController';
import { calculateScaledMacros } from '../../logic/nutrition';
import {
  nutritionService,
  type FoodDTO,
  type FoodLogDTO,
  type MealTemplateDTO,
} from '../../services/nutritionService';

type SheetTab = 'saved' | 'recent' | 'meals' | 'custom';

interface AddFoodSheetProps {
  readonly visible: boolean;
  readonly date: string;
  readonly mealSlot: MealSlot;
  readonly onClose: () => void;
  readonly onLogged: () => void;
  readonly onCreateNewFood: () => void;
}

export function AddFoodSheet({
  visible,
  date,
  mealSlot,
  onClose,
  onLogged,
  onCreateNewFood,
}: AddFoodSheetProps): React.ReactElement {
  const [activeTab, setActiveTab] = useState<SheetTab>('saved');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedFoods, setSavedFoods] = useState<FoodDTO[]>([]);
  const [recentLogs, setRecentLogs] = useState<FoodLogDTO[]>([]);
  const [mealTemplates, setMealTemplates] = useState<MealTemplateDTO[]>([]);

  const [selectedFoodId, setSelectedFoodId] = useState<string | null>(null);
  const [quantityText, setQuantityText] = useState('');

  // Custom tab form
  const [customName, setCustomName] = useState('');
  const [customQuantity, setCustomQuantity] = useState('1');
  const [customUnit, setCustomUnit] = useState<string>(SERVING_UNITS[2]);
  const [customCalories, setCustomCalories] = useState('');
  const [customProtein, setCustomProtein] = useState('');

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!visible) return;
    setErrorMessage(null);
    setSelectedFoodId(null);
    setQuantityText('');
    setSearchQuery('');

    let active = true;
    void Promise.all([
      nutritionService.listFoods(),
      nutritionService.getRecentLoggedFoods(),
      nutritionService.listMealTemplates(),
    ]).then(([foods, recents, meals]) => {
      if (!active) return;
      setSavedFoods(foods);
      setRecentLogs(recents);
      setMealTemplates(meals);
    });

    return () => {
      active = false;
    };
  }, [visible]);

  const filteredSavedFoods = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return savedFoods;
    return savedFoods.filter(
      (f) => f.name.toLowerCase().includes(q) || (f.brand?.toLowerCase().includes(q) ?? false)
    );
  }, [savedFoods, searchQuery]);

  const filteredRecent = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return recentLogs;
    return recentLogs.filter((r) => r.foodName.toLowerCase().includes(q));
  }, [recentLogs, searchQuery]);

  const filteredMeals = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return mealTemplates;
    return mealTemplates.filter((m) => m.name.toLowerCase().includes(q));
  }, [mealTemplates, searchQuery]);

  const selectedFood = useMemo(
    () => savedFoods.find((f) => f.id === selectedFoodId) ?? null,
    [savedFoods, selectedFoodId]
  );

  const liveScaledPreview = useMemo(() => {
    if (!selectedFood) return null;
    const qty = Number(quantityText);
    return calculateScaledMacros(selectedFood, qty);
  }, [selectedFood, quantityText]);

  const handleSelectSavedFood = (food: FoodDTO): void => {
    setSelectedFoodId(food.id);
    setQuantityText(String(food.baseQuantity));
    setErrorMessage(null);
  };

  const handleLogSavedFood = async (): Promise<void> => {
    if (!selectedFood) return;
    setIsSubmitting(true);
    setErrorMessage(null);

    const res = await foodController.addSavedFoodToLog({
      date,
      mealSlot,
      foodId: selectedFood.id,
      quantity: Number(quantityText),
    });

    setIsSubmitting(false);
    if (!res.ok) {
      setErrorMessage(res.error.message);
      return;
    }

    onLogged();
    onClose();
  };

  const handleLogRecentItem = async (recent: FoodLogDTO): Promise<void> => {
    setIsSubmitting(true);
    setErrorMessage(null);

    const res = recent.foodId
      ? await foodController.addSavedFoodToLog({
          date,
          mealSlot,
          foodId: recent.foodId,
          quantity: recent.quantity,
        })
      : await foodController.addCustomFoodToLog({
          date,
          mealSlot,
          foodId: null,
          foodName: recent.foodName,
          servingUnit: recent.servingUnit,
          quantity: recent.quantity,
          calories: recent.calories,
          proteinG: recent.proteinG,
          carbsG: recent.carbsG,
          fatG: recent.fatG,
          fiberG: recent.fiberG,
        });

    setIsSubmitting(false);
    if (!res.ok) {
      setErrorMessage(res.error.message);
      return;
    }
    onLogged();
    onClose();
  };

  const handleLogMealTemplate = async (templateId: string): Promise<void> => {
    setIsSubmitting(true);
    setErrorMessage(null);
    const res = await foodController.logMealTemplateToSlot({
      templateId,
      date,
      mealSlot,
    });
    setIsSubmitting(false);
    if (!res.ok) {
      setErrorMessage(res.error.message);
      return;
    }
    onLogged();
    onClose();
  };

  const handleLogCustomFood = async (): Promise<void> => {
    setIsSubmitting(true);
    setErrorMessage(null);

    const res = await foodController.addCustomFoodToLog({
      date,
      mealSlot,
      foodId: null,
      foodName: customName,
      servingUnit: customUnit,
      quantity: Number(customQuantity),
      calories: Number(customCalories),
      proteinG: Number(customProtein),
      carbsG: null,
      fatG: null,
      fiberG: null,
    });

    setIsSubmitting(false);
    if (!res.ok) {
      setErrorMessage(res.error.message);
      return;
    }
    setCustomName('');
    setCustomCalories('');
    setCustomProtein('');
    onLogged();
    onClose();
  };

  const tabs: ReadonlyArray<{ key: SheetTab; label: string }> = [
    { key: 'saved', label: 'Saved' },
    { key: 'recent', label: 'Recent' },
    { key: 'meals', label: 'Meals' },
    { key: 'custom', label: 'Custom' },
  ];

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <SafeAreaView style={styles.sheet} edges={['bottom']}>
          <View style={styles.handleWrap}>
            <View style={styles.handle} />
          </View>

          <View style={styles.sheetHeader}>
            <Text style={styles.sheetTitle}>
              Add to {APP_STRINGS.labels.mealSlots[mealSlot]}
            </Text>
            <Pressable
              accessibilityLabel="Close sheet"
              accessibilityRole="button"
              hitSlop={8}
              onPress={onClose}
              style={styles.closeBtn}
            >
              <X size={18} color={THEME.colors.onSurfaceMuted} />
            </Pressable>
          </View>

          <View style={styles.controlsWrap}>
            {activeTab !== 'custom' ? (
              <View style={styles.searchWrap}>
                <Search size={16} color={THEME.colors.onSurfaceMuted} />
                <TextInput
                  style={styles.searchInput}
                  placeholder={APP_STRINGS.food.searchFoodsPlaceholder}
                  placeholderTextColor={THEME.colors.onSurfaceMuted}
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />
              </View>
            ) : null}

            <View style={styles.tabTrack} accessibilityRole="tablist">
              {tabs.map((tab) => {
                const selected = tab.key === activeTab;
                return (
                  <Pressable
                    key={tab.key}
                    accessibilityRole="tab"
                    accessibilityState={{ selected }}
                    onPress={() => {
                      setActiveTab(tab.key);
                      setErrorMessage(null);
                    }}
                    style={[styles.tabButton, selected && styles.tabButtonSelected]}
                  >
                    <Text style={[styles.tabText, selected && styles.tabTextSelected]}>
                      {tab.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}

          <ScrollView contentContainerStyle={styles.listContent} keyboardShouldPersistTaps="handled">
            {activeTab === 'saved' ? (
              <>
                {filteredSavedFoods.length === 0 ? (
                  <View style={styles.emptyCard}>
                    <Text style={styles.emptyText}>{APP_STRINGS.food.noSavedFoods}</Text>
                    <Pressable
                      accessibilityRole="button"
                      onPress={() => {
                        onClose();
                        onCreateNewFood();
                      }}
                      style={styles.inlineActionBtn}
                    >
                      <Text style={styles.inlineActionText}>+ {APP_STRINGS.food.createFoodTitle}</Text>
                    </Pressable>
                  </View>
                ) : (
                  filteredSavedFoods.map((food) => {
                    const isSelected = food.id === selectedFoodId;
                    if (isSelected) {
                      return (
                        <View key={food.id} style={styles.selectedCard}>
                          <View style={styles.foodRowHeader}>
                            <View style={styles.foodTitleWrap}>
                              <Star
                                size={16}
                                color={THEME.colors.primary}
                                fill={food.isFavorite ? THEME.colors.primary : 'transparent'}
                              />
                              <View style={styles.flexOne}>
                                <Text style={styles.foodTitle}>{food.name}</Text>
                                <Text style={styles.foodSub}>
                                  {food.calories} kcal • {food.proteinG}g P per {food.baseQuantity}{' '}
                                  {food.servingUnit}
                                </Text>
                              </View>
                            </View>
                            <Text style={styles.sourcePill}>
                              {APP_STRINGS.labels.foodSources[food.source]}
                            </Text>
                          </View>

                          <View style={styles.qtyRow}>
                            <View style={styles.flexOne}>
                              <FormField
                                label={`Quantity (${food.servingUnit})`}
                                keyboardType="decimal-pad"
                                value={quantityText}
                                onChangeText={setQuantityText}
                              />
                            </View>
                          </View>

                          {liveScaledPreview ? (
                            <View style={styles.previewStrip}>
                              <Text style={styles.previewLabel}>
                                {APP_STRINGS.food.calculatedLabel}
                              </Text>
                              <Text style={styles.previewValue}>
                                {liveScaledPreview.calories} kcal • {liveScaledPreview.proteinG}g protein
                              </Text>
                            </View>
                          ) : null}

                          <Pressable
                            accessibilityRole="button"
                            disabled={isSubmitting}
                            onPress={() => void handleLogSavedFood()}
                            style={styles.logButton}
                          >
                            <Text style={styles.logButtonText}>{APP_STRINGS.food.logFoodCta}</Text>
                          </Pressable>
                        </View>
                      );
                    }

                    return (
                      <Pressable
                        key={food.id}
                        accessibilityRole="button"
                        onPress={() => handleSelectSavedFood(food)}
                        style={styles.foodRowCard}
                      >
                        <View style={styles.foodTitleWrap}>
                          <Star
                            size={16}
                            color={
                              food.isFavorite ? THEME.colors.primary : THEME.colors.onSurfaceMuted
                            }
                            fill={food.isFavorite ? THEME.colors.primary : 'transparent'}
                          />
                          <View style={styles.flexOne}>
                            <Text style={styles.foodTitle}>{food.name}</Text>
                            <Text style={styles.foodSub}>
                              {food.calories} kcal • {food.proteinG}g P ({food.baseQuantity}{' '}
                              {food.servingUnit})
                            </Text>
                          </View>
                        </View>
                        <Text style={styles.sourcePill}>
                          {APP_STRINGS.labels.foodSources[food.source]}
                        </Text>
                      </Pressable>
                    );
                  })
                )}
              </>
            ) : null}

            {activeTab === 'recent' ? (
              filteredRecent.length === 0 ? (
                <View style={styles.emptyCard}>
                  <Text style={styles.emptyText}>{APP_STRINGS.food.noRecentFoods}</Text>
                </View>
              ) : (
                filteredRecent.map((item) => (
                  <Pressable
                    key={item.id}
                    accessibilityRole="button"
                    disabled={isSubmitting}
                    onPress={() => void handleLogRecentItem(item)}
                    style={styles.foodRowCard}
                  >
                    <View style={styles.flexOne}>
                      <Text style={styles.foodTitle}>{item.foodName}</Text>
                      <Text style={styles.foodSub}>
                        {item.quantity} {item.servingUnit}
                      </Text>
                    </View>
                    <Text style={styles.previewValue}>
                      {item.calories} kcal • {item.proteinG}g P
                    </Text>
                  </Pressable>
                ))
              )
            ) : null}

            {activeTab === 'meals' ? (
              filteredMeals.length === 0 ? (
                <View style={styles.emptyCard}>
                  <Text style={styles.emptyText}>{APP_STRINGS.food.noMealTemplates}</Text>
                </View>
              ) : (
                filteredMeals.map((meal) => (
                  <View key={meal.id} style={styles.foodRowCardColumn}>
                    <View style={styles.foodRowHeader}>
                      <View style={styles.flexOne}>
                        <Text style={styles.foodTitle}>{meal.name}</Text>
                        <Text style={styles.foodSub}>
                          {meal.items.length} items • {meal.totalCalories} kcal •{' '}
                          {meal.totalProteinG}g P
                        </Text>
                      </View>
                      <Pressable
                        accessibilityRole="button"
                        disabled={isSubmitting}
                        onPress={() => void handleLogMealTemplate(meal.id)}
                        style={styles.smallPrimaryBtn}
                      >
                        <Text style={styles.smallPrimaryText}>Log Meal</Text>
                      </Pressable>
                    </View>
                  </View>
                ))
              )
            ) : null}

            {activeTab === 'custom' ? (
              <View style={styles.customFormCard}>
                <FormField
                  label="Item Name"
                  placeholder="e.g., Homemade dal bowl"
                  value={customName}
                  onChangeText={setCustomName}
                />
                <View style={styles.qtyRow}>
                  <View style={styles.flexOne}>
                    <FormField
                      label="Quantity"
                      keyboardType="decimal-pad"
                      value={customQuantity}
                      onChangeText={setCustomQuantity}
                    />
                  </View>
                  <View style={styles.flexOne}>
                    <FormField
                      label="Unit"
                      value={customUnit}
                      onChangeText={setCustomUnit}
                      placeholder="serving"
                    />
                  </View>
                </View>
                <View style={styles.qtyRow}>
                  <View style={styles.flexOne}>
                    <FormField
                      label="Calories (kcal)"
                      keyboardType="number-pad"
                      value={customCalories}
                      onChangeText={setCustomCalories}
                      placeholder="250"
                    />
                  </View>
                  <View style={styles.flexOne}>
                    <FormField
                      label="Protein (g)"
                      keyboardType="decimal-pad"
                      value={customProtein}
                      onChangeText={setCustomProtein}
                      placeholder="15"
                    />
                  </View>
                </View>
                <Pressable
                  accessibilityRole="button"
                  disabled={isSubmitting}
                  onPress={() => void handleLogCustomFood()}
                  style={styles.logButton}
                >
                  <Text style={styles.logButtonText}>{APP_STRINGS.food.logFoodCta}</Text>
                </Pressable>
              </View>
            ) : null}
          </ScrollView>
        </SafeAreaView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: THEME.colors.surface,
    borderTopLeftRadius: THEME.radii.lg,
    borderTopRightRadius: THEME.radii.lg,
    borderTopWidth: 1,
    borderColor: THEME.colors.border,
    maxHeight: '88%',
    minHeight: '60%',
  },
  handleWrap: {
    alignItems: 'center',
    paddingTop: THEME.spacing.sm + 2,
    paddingBottom: THEME.spacing.xs,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: THEME.radii.full,
    backgroundColor: THEME.colors.border,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: THEME.spacing.pageMargin,
    paddingVertical: THEME.spacing.sm + 2,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
  },
  sheetTitle: {
    ...THEME.typography.headlineMd,
    color: THEME.colors.onSurface,
  },
  closeBtn: {
    padding: THEME.spacing.xs,
  },
  controlsWrap: {
    paddingHorizontal: THEME.spacing.pageMargin,
    paddingTop: THEME.spacing.md,
    paddingBottom: THEME.spacing.sm,
    gap: THEME.spacing.sm,
  },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: THEME.spacing.sm,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    backgroundColor: THEME.colors.background,
    borderRadius: THEME.radii.default,
    paddingHorizontal: THEME.spacing.md,
  },
  searchInput: {
    flex: 1,
    ...THEME.typography.bodyMd,
    color: THEME.colors.onSurface,
    paddingVertical: THEME.spacing.sm + 2,
  },
  tabTrack: {
    flexDirection: 'row',
    backgroundColor: THEME.colors.surfaceSubtle,
    borderRadius: THEME.radii.default,
    padding: 4,
    gap: 4,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: THEME.spacing.sm - 2,
    borderRadius: THEME.radii.sm,
  },
  tabButtonSelected: {
    backgroundColor: THEME.colors.surface,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  tabText: {
    ...THEME.typography.labelMd,
    color: THEME.colors.onSurfaceSubtle,
  },
  tabTextSelected: {
    color: THEME.colors.onSurface,
    fontWeight: '600',
  },
  errorText: {
    ...THEME.typography.bodySm,
    color: THEME.colors.danger,
    paddingHorizontal: THEME.spacing.pageMargin,
    paddingBottom: THEME.spacing.xs,
  },
  listContent: {
    padding: THEME.spacing.pageMargin,
    gap: THEME.spacing.sm,
    paddingBottom: THEME.spacing.xl,
  },
  emptyCard: {
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.radii.md,
    padding: THEME.spacing.lg,
    gap: THEME.spacing.md,
    backgroundColor: THEME.colors.background,
  },
  emptyText: {
    ...THEME.typography.bodyMd,
    color: THEME.colors.onSurfaceMuted,
  },
  inlineActionBtn: {
    alignSelf: 'flex-start',
    backgroundColor: THEME.colors.primary,
    borderRadius: THEME.radii.default,
    paddingHorizontal: THEME.spacing.md,
    paddingVertical: THEME.spacing.sm,
  },
  inlineActionText: {
    ...THEME.typography.labelMd,
    color: THEME.colors.onPrimary,
  },
  selectedCard: {
    borderWidth: 1,
    borderColor: THEME.colors.primary,
    backgroundColor: THEME.colors.primaryTint,
    borderRadius: THEME.radii.md,
    padding: THEME.spacing.md,
    gap: THEME.spacing.md,
  },
  foodRowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: THEME.colors.border,
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.md,
    padding: THEME.spacing.md,
    gap: THEME.spacing.sm,
  },
  foodRowCardColumn: {
    borderWidth: 1,
    borderColor: THEME.colors.border,
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.md,
    padding: THEME.spacing.md,
    gap: THEME.spacing.sm,
  },
  foodRowHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: THEME.spacing.sm,
  },
  foodTitleWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: THEME.spacing.sm,
  },
  flexOne: {
    flex: 1,
  },
  foodTitle: {
    ...THEME.typography.titleSm,
    color: THEME.colors.onSurface,
  },
  foodSub: {
    ...THEME.typography.bodySm,
    ...THEME.tabularNums,
    color: THEME.colors.onSurfaceMuted,
  },
  sourcePill: {
    ...THEME.typography.labelSm,
    color: THEME.colors.onSurfaceSubtle,
    backgroundColor: THEME.colors.surfaceSubtle,
    paddingHorizontal: THEME.spacing.sm,
    paddingVertical: 3,
    borderRadius: THEME.radii.full,
  },
  qtyRow: {
    flexDirection: 'row',
    gap: THEME.spacing.sm,
  },
  previewStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: THEME.colors.surface,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.radii.default,
    paddingHorizontal: THEME.spacing.md,
    paddingVertical: THEME.spacing.sm,
  },
  previewLabel: {
    ...THEME.typography.labelSm,
    color: THEME.colors.onSurfaceMuted,
  },
  previewValue: {
    ...THEME.typography.titleSm,
    ...THEME.tabularNums,
    color: THEME.colors.primary,
  },
  logButton: {
    backgroundColor: THEME.colors.primary,
    borderRadius: THEME.radii.default,
    paddingVertical: THEME.spacing.md,
    alignItems: 'center',
  },
  logButtonText: {
    ...THEME.typography.labelLg,
    color: THEME.colors.onPrimary,
  },
  smallPrimaryBtn: {
    backgroundColor: THEME.colors.primary,
    borderRadius: THEME.radii.default,
    paddingHorizontal: THEME.spacing.md,
    paddingVertical: THEME.spacing.sm,
  },
  smallPrimaryText: {
    ...THEME.typography.labelMd,
    color: THEME.colors.onPrimary,
  },
  customFormCard: {
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.radii.md,
    padding: THEME.spacing.md,
    gap: THEME.spacing.md,
  },
});
