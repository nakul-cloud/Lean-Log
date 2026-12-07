import React, { useCallback, useState } from 'react';
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Trash2,
} from 'lucide-react-native';

import { FormField } from '../../components/ui/FormField';
import { MEAL_SLOTS, type MealSlot } from '../../config/constants';
import { APP_STRINGS } from '../../config/strings';
import { THEME } from '../../config/theme';
import { foodController } from '../../controllers/foodController';
import {
  calculateCaloriesRemaining,
  calculateDailyTotals,
  calculateProteinRemaining,
  type DailyMacroTotals,
} from '../../logic/nutrition';
import type { RootStackParamList } from '../../routes/types';
import type { FoodLogDTO } from '../../services/nutritionService';
import { useAppStore } from '../../store/useAppStore';
import { formatDisplayDate, getTodayDateString, shiftDateString } from '../../utils/dateUtils';
import { AddFoodSheet } from './AddFoodSheet';

const EMPTY_TOTALS: DailyMacroTotals = {
  calories: 0,
  proteinG: 0,
  carbsG: 0,
  fatG: 0,
  fiberG: 0,
};

export function FoodLogScreen(): React.ReactElement {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const profile = useAppStore((state) => state.profile);

  const [selectedDate, setSelectedDate] = useState<string>(getTodayDateString);
  const [entries, setEntries] = useState<FoodLogDTO[]>([]);
  const [totals, setTotals] = useState<DailyMacroTotals>(EMPTY_TOTALS);
  const [expandedSlots, setExpandedSlots] = useState<Record<MealSlot, boolean>>({
    breakfast: true,
    lunch: true,
    snack: false,
    dinner: false,
  });

  const [addSheetSlot, setAddSheetSlot] = useState<MealSlot | null>(null);

  // Quantity editor state
  const [editingEntry, setEditingEntry] = useState<FoodLogDTO | null>(null);
  const [editQtyText, setEditQtyText] = useState('');
  const [editError, setEditError] = useState<string | null>(null);

  // Repeat yesterday confirmation modal
  const [repeatPreview, setRepeatPreview] = useState<FoodLogDTO[] | null>(null);

  const loadDay = useCallback(async (dateToLoad: string) => {
    const res = await foodController.loadDayFoodState(dateToLoad);
    if (res.ok) {
      setEntries(res.data.entries);
      setTotals(res.data.totals);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      void loadDay(selectedDate);
    }, [loadDay, selectedDate])
  );

  const calorieTarget = profile?.calorieTarget ?? 0;
  const proteinTarget = profile?.proteinTargetG ?? 0;
  const calRemaining = calculateCaloriesRemaining(calorieTarget, totals.calories);
  const proRemaining = calculateProteinRemaining(proteinTarget, totals.proteinG);

  const calRatio = calorieTarget > 0 ? Math.min(1, totals.calories / calorieTarget) : 0;
  const proRatio = proteinTarget > 0 ? Math.min(1, totals.proteinG / proteinTarget) : 0;

  const toggleSlot = (slot: MealSlot): void => {
    setExpandedSlots((prev) => ({ ...prev, [slot]: !prev[slot] }));
  };

  const handleOpenRepeatYesterday = async (): Promise<void> => {
    const res = await foodController.getYesterdayRepeatPreview(selectedDate);
    if (!res.ok) {
      Alert.alert(APP_STRINGS.errors.unexpectedTitle, res.error.message);
      return;
    }
    if (res.data.length === 0) {
      Alert.alert(APP_STRINGS.food.repeatYesterdayTitle, APP_STRINGS.food.repeatYesterdayEmpty);
      return;
    }
    setRepeatPreview(res.data);
  };

  const handleConfirmRepeat = async (): Promise<void> => {
    if (!repeatPreview) return;
    const res = await foodController.confirmRepeatYesterday(selectedDate, repeatPreview);
    setRepeatPreview(null);
    if (res.ok) {
      await loadDay(selectedDate);
    }
  };

  const handleDeleteEntry = (entry: FoodLogDTO): void => {
    Alert.alert(APP_STRINGS.food.deleteConfirmTitle, `${APP_STRINGS.food.deleteConfirmBody} (${entry.foodName})`, [
      { text: APP_STRINGS.food.cancel, style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () => {
          void foodController
            .deleteFoodLog({ logId: entry.id, date: selectedDate })
            .then(() => loadDay(selectedDate));
        },
      },
    ]);
  };

  const handleSaveQuantityEdit = async (): Promise<void> => {
    if (!editingEntry) return;
    const res = await foodController.updateLogQuantity({
      logId: editingEntry.id,
      date: selectedDate,
      quantity: Number(editQtyText),
    });
    if (!res.ok) {
      setEditError(res.error.message);
      return;
    }
    setEditingEntry(null);
    await loadDay(selectedDate);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.dateControls}>
          <Pressable
            accessibilityLabel="Previous day"
            accessibilityRole="button"
            onPress={() => setSelectedDate((d) => shiftDateString(d, -1))}
            style={styles.iconCircle}
          >
            <ChevronLeft size={16} color={THEME.colors.onSurfaceMuted} />
          </Pressable>
          <Text style={styles.dateTitle}>{formatDisplayDate(selectedDate)}</Text>
          <Pressable
            accessibilityLabel="Next day"
            accessibilityRole="button"
            onPress={() => setSelectedDate((d) => shiftDateString(d, 1))}
            style={styles.iconCircle}
          >
            <ChevronRight size={16} color={THEME.colors.onSurfaceMuted} />
          </Pressable>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('SavedFoods')}
          style={styles.savedFoodsBtn}
        >
          <Text style={styles.savedFoodsBtnText}>{APP_STRINGS.food.savedFoodsTitle}</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Summary Card */}
        <View style={styles.summaryCard}>
          <View style={styles.progressBlock}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressTitle}>
                Calories: {totals.calories} / {calorieTarget} kcal
              </Text>
              <Text style={styles.progressRemaining}>{calRemaining} left</Text>
            </View>
            <View style={styles.barTrack}>
              <View style={[styles.barFill, { width: `${Math.round(calRatio * 100)}%` }]} />
            </View>
          </View>

          <View style={styles.progressBlock}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressTitle}>
                Protein: {totals.proteinG} / {proteinTarget} g
              </Text>
              <Text style={styles.progressRemaining}>{proRemaining} g left</Text>
            </View>
            <View style={styles.barTrack}>
              <View style={[styles.barFill, { width: `${Math.round(proRatio * 100)}%` }]} />
            </View>
          </View>

          <View style={styles.macroPillsRow}>
            <Text style={styles.macroPill}>Carbs {totals.carbsG}g</Text>
            <Text style={styles.macroPill}>Fat {totals.fatG}g</Text>
            <Text style={styles.macroPill}>Fiber {totals.fiberG}g</Text>
          </View>
        </View>

        {/* Quick Action Strip */}
        <View style={styles.actionsStrip}>
          <Pressable
            accessibilityRole="button"
            onPress={() => setAddSheetSlot('breakfast')}
            style={styles.primaryActionBtn}
          >
            <Text style={styles.primaryActionText}>{APP_STRINGS.food.addFoodButton}</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() =>
              navigation.navigate('SavedMeals', {
                targetDate: selectedDate,
                targetSlot: 'lunch',
              })
            }
            style={styles.secondaryActionBtn}
          >
            <Text style={styles.secondaryActionText}>{APP_STRINGS.food.savedMealsButton}</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => void handleOpenRepeatYesterday()}
            style={styles.secondaryActionBtn}
          >
            <Text style={styles.secondaryActionText}>{APP_STRINGS.food.repeatYesterdayButton}</Text>
          </Pressable>
        </View>

        {/* Meal Slots */}
        <View style={styles.mealsList}>
          {MEAL_SLOTS.map((slot) => {
            const slotEntries = entries.filter((e) => e.mealSlot === slot);
            const slotTotals = calculateDailyTotals(slotEntries);
            const isExpanded = expandedSlots[slot];

            return (
              <View key={slot} style={styles.mealCard}>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => toggleSlot(slot)}
                  style={styles.mealHeader}
                >
                  <View>
                    <Text style={styles.mealTitle}>{APP_STRINGS.labels.mealSlots[slot]}</Text>
                    <Text style={styles.mealSub}>
                      {slotTotals.calories} kcal • {slotTotals.proteinG}g protein
                    </Text>
                  </View>
                  {isExpanded ? (
                    <ChevronUp size={18} color={THEME.colors.onSurfaceMuted} />
                  ) : (
                    <ChevronDown size={18} color={THEME.colors.onSurfaceMuted} />
                  )}
                </Pressable>

                {isExpanded ? (
                  <View style={styles.mealBody}>
                    {slotEntries.map((item) => (
                      <View key={item.id} style={styles.entryRow}>
                        <Pressable
                          accessibilityRole="button"
                          onPress={() => {
                            setEditingEntry(item);
                            setEditQtyText(String(item.quantity));
                            setEditError(null);
                          }}
                          style={styles.entryMain}
                        >
                          <Text style={styles.entryName}>{item.foodName}</Text>
                          <Text style={styles.entryMeta}>
                            {item.quantity} {item.servingUnit}
                          </Text>
                        </Pressable>

                        <View style={styles.entryRight}>
                          <View style={styles.entryNumbers}>
                            <Text style={styles.entryCal}>{item.calories} kcal</Text>
                            <Text style={styles.entryPro}>{item.proteinG}g P</Text>
                          </View>
                          <Pressable
                            accessibilityLabel={`Delete ${item.foodName}`}
                            accessibilityRole="button"
                            hitSlop={8}
                            onPress={() => handleDeleteEntry(item)}
                          >
                            <Trash2 size={16} color={THEME.colors.onSurfaceMuted} />
                          </Pressable>
                        </View>
                      </View>
                    ))}

                    <Pressable
                      accessibilityRole="button"
                      onPress={() => setAddSheetSlot(slot)}
                      style={styles.addSlotBtn}
                    >
                      <Text style={styles.addSlotText}>
                        {APP_STRINGS.food.addToPrefix} {APP_STRINGS.labels.mealSlots[slot]}
                      </Text>
                    </Pressable>
                  </View>
                ) : null}
              </View>
            );
          })}
        </View>
      </ScrollView>

      <AddFoodSheet
        visible={addSheetSlot !== null}
        date={selectedDate}
        mealSlot={addSheetSlot ?? 'breakfast'}
        onClose={() => setAddSheetSlot(null)}
        onLogged={() => void loadDay(selectedDate)}
        onCreateNewFood={() => navigation.navigate('CreateFood')}
      />

      {/* Quantity Edit Modal */}
      <Modal
        visible={editingEntry !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setEditingEntry(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Edit Quantity — {editingEntry?.foodName}</Text>
            <FormField
              label={`Quantity (${editingEntry?.servingUnit ?? ''})`}
              keyboardType="decimal-pad"
              value={editQtyText}
              onChangeText={setEditQtyText}
              error={editError ?? undefined}
            />
            <View style={styles.modalActions}>
              <Pressable
                accessibilityRole="button"
                onPress={() => setEditingEntry(null)}
                style={styles.modalCancelBtn}
              >
                <Text style={styles.secondaryActionText}>{APP_STRINGS.food.cancel}</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={() => void handleSaveQuantityEdit()}
                style={styles.modalConfirmBtn}
              >
                <Text style={styles.primaryActionText}>{APP_STRINGS.settings.saveChanges}</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      {/* Repeat Yesterday Confirmation Modal */}
      <Modal
        visible={repeatPreview !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setRepeatPreview(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>{APP_STRINGS.food.repeatYesterdayTitle}</Text>
            <Text style={styles.modalSub}>{APP_STRINGS.food.repeatYesterdayConfirm}</Text>
            <ScrollView style={styles.previewList}>
              {repeatPreview?.map((item) => (
                <Text key={item.id} style={styles.previewItem}>
                  • {item.foodName} ({item.quantity} {item.servingUnit}) — {item.calories} kcal
                </Text>
              ))}
            </ScrollView>
            <View style={styles.modalActions}>
              <Pressable
                accessibilityRole="button"
                onPress={() => setRepeatPreview(null)}
                style={styles.modalCancelBtn}
              >
                <Text style={styles.secondaryActionText}>{APP_STRINGS.food.cancel}</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={() => void handleConfirmRepeat()}
                style={styles.modalConfirmBtn}
              >
                <Text style={styles.primaryActionText}>{APP_STRINGS.food.confirmAdd}</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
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
  dateControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: THEME.spacing.sm,
  },
  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: THEME.radii.full,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    backgroundColor: THEME.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateTitle: {
    ...THEME.typography.titleMd,
    ...THEME.tabularNums,
    color: THEME.colors.onSurface,
  },
  savedFoodsBtn: {
    borderWidth: 1,
    borderColor: THEME.colors.border,
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.default,
    paddingHorizontal: THEME.spacing.md,
    paddingVertical: THEME.spacing.sm - 2,
  },
  savedFoodsBtnText: {
    ...THEME.typography.labelMd,
    color: THEME.colors.onSurface,
  },
  scrollContent: {
    padding: THEME.spacing.pageMargin,
    gap: THEME.spacing.md,
    paddingBottom: THEME.spacing.xl * 2,
  },
  summaryCard: {
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    padding: THEME.spacing.lg,
    gap: THEME.spacing.md,
  },
  progressBlock: {
    gap: THEME.spacing.xs + 2,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressTitle: {
    ...THEME.typography.titleSm,
    ...THEME.tabularNums,
    color: THEME.colors.onSurface,
  },
  progressRemaining: {
    ...THEME.typography.bodySm,
    ...THEME.tabularNums,
    color: THEME.colors.onSurfaceMuted,
  },
  barTrack: {
    height: 8,
    borderRadius: THEME.radii.full,
    backgroundColor: THEME.colors.surfaceSubtle,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: THEME.radii.full,
    backgroundColor: THEME.colors.primary,
  },
  macroPillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: THEME.spacing.xs,
  },
  macroPill: {
    ...THEME.typography.labelMd,
    ...THEME.tabularNums,
    color: THEME.colors.onSurfaceSubtle,
    backgroundColor: THEME.colors.surfaceSubtle,
    borderRadius: THEME.radii.full,
    paddingHorizontal: THEME.spacing.md,
    paddingVertical: THEME.spacing.xs,
  },
  actionsStrip: {
    flexDirection: 'row',
    gap: THEME.spacing.sm,
  },
  primaryActionBtn: {
    flex: 1,
    backgroundColor: THEME.colors.primary,
    borderRadius: THEME.radii.default,
    paddingVertical: THEME.spacing.sm + 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryActionText: {
    ...THEME.typography.labelSm,
    color: THEME.colors.onPrimary,
  },
  secondaryActionBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.default,
    paddingVertical: THEME.spacing.sm + 2,
    paddingHorizontal: THEME.spacing.xs,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryActionText: {
    ...THEME.typography.labelSm,
    color: THEME.colors.onSurface,
  },
  mealsList: {
    gap: THEME.spacing.md,
  },
  mealCard: {
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    overflow: 'hidden',
  },
  mealHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: THEME.spacing.lg,
    paddingVertical: THEME.spacing.md + 2,
  },
  mealTitle: {
    ...THEME.typography.titleMd,
    color: THEME.colors.onSurface,
  },
  mealSub: {
    ...THEME.typography.bodySm,
    ...THEME.tabularNums,
    color: THEME.colors.onSurfaceMuted,
  },
  mealBody: {
    borderTopWidth: 1,
    borderTopColor: THEME.colors.border,
    paddingHorizontal: THEME.spacing.lg,
    paddingVertical: THEME.spacing.md,
    gap: THEME.spacing.sm,
  },
  entryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: THEME.spacing.xs + 2,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
    gap: THEME.spacing.sm,
  },
  entryMain: {
    flex: 1,
  },
  entryName: {
    ...THEME.typography.bodyMd,
    color: THEME.colors.onSurface,
  },
  entryMeta: {
    ...THEME.typography.bodySm,
    ...THEME.tabularNums,
    color: THEME.colors.onSurfaceMuted,
  },
  entryRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: THEME.spacing.md,
  },
  entryNumbers: {
    alignItems: 'flex-end',
  },
  entryCal: {
    ...THEME.typography.titleSm,
    ...THEME.tabularNums,
    color: THEME.colors.onSurface,
  },
  entryPro: {
    ...THEME.typography.bodySm,
    ...THEME.tabularNums,
    color: THEME.colors.onSurfaceMuted,
  },
  addSlotBtn: {
    marginTop: THEME.spacing.xs,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    backgroundColor: THEME.colors.background,
    borderRadius: THEME.radii.default,
    paddingVertical: THEME.spacing.sm,
    alignItems: 'center',
  },
  addSlotText: {
    ...THEME.typography.labelMd,
    color: THEME.colors.primary,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'center',
    padding: THEME.spacing.pageMargin,
  },
  modalCard: {
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    padding: THEME.spacing.lg,
    gap: THEME.spacing.md,
  },
  modalTitle: {
    ...THEME.typography.headlineMd,
    color: THEME.colors.onSurface,
  },
  modalSub: {
    ...THEME.typography.bodyMd,
    color: THEME.colors.onSurfaceSubtle,
  },
  previewList: {
    maxHeight: 200,
  },
  previewItem: {
    ...THEME.typography.bodySm,
    ...THEME.tabularNums,
    color: THEME.colors.onSurface,
    paddingVertical: 3,
  },
  modalActions: {
    flexDirection: 'row',
    gap: THEME.spacing.sm,
  },
  modalCancelBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.radii.default,
    paddingVertical: THEME.spacing.md,
    alignItems: 'center',
  },
  modalConfirmBtn: {
    flex: 1,
    backgroundColor: THEME.colors.primary,
    borderRadius: THEME.radii.default,
    paddingVertical: THEME.spacing.md,
    alignItems: 'center',
  },
});
