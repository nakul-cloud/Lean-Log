import React, { useEffect, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import { ArrowLeft, Star } from 'lucide-react-native';

import { FormField } from '../../components/ui/FormField';
import { FOOD_SOURCES, SERVING_UNITS, type FoodSource } from '../../config/constants';
import { APP_STRINGS } from '../../config/strings';
import { THEME } from '../../config/theme';
import { foodController } from '../../controllers/foodController';
import type { RootStackParamList } from '../../routes/types';
import { nutritionService } from '../../services/nutritionService';

function toOptionalMacro(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const parsed = Number(trimmed);
  return Number.isFinite(parsed) ? parsed : Number.NaN;
}

export function CreateFoodScreen(): React.ReactElement {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'CreateFood'>>();
  const editingFoodId = route.params?.foodId;

  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [baseQuantity, setBaseQuantity] = useState('100');
  const [servingUnit, setServingUnit] = useState<string>(SERVING_UNITS[0]);
  const [calories, setCalories] = useState('');
  const [proteinG, setProteinG] = useState('');
  const [carbsG, setCarbsG] = useState('');
  const [fatG, setFatG] = useState('');
  const [fiberG, setFiberG] = useState('');
  const [source, setSource] = useState<FoodSource>('package_label');
  const [isFavorite, setIsFavorite] = useState(false);
  const [isAutoDaily, setIsAutoDaily] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!editingFoodId) return;
    let active = true;
    void nutritionService.getFoodById(editingFoodId).then((food) => {
      if (!active) return;
      setName(food.name);
      setBrand(food.brand ?? '');
      setBaseQuantity(String(food.baseQuantity));
      setServingUnit(food.servingUnit);
      setCalories(String(food.calories));
      setProteinG(String(food.proteinG));
      setCarbsG(food.carbsG != null ? String(food.carbsG) : '');
      setFatG(food.fatG != null ? String(food.fatG) : '');
      setFiberG(food.fiberG != null ? String(food.fiberG) : '');
      setSource(food.source);
      setIsFavorite(food.isFavorite);
      setIsAutoDaily(food.isAutoDaily);
    });
    return () => {
      active = false;
    };
  }, [editingFoodId]);

  const handleSave = async (): Promise<void> => {
    setIsSaving(true);
    setErrors({});
    setSubmitError(null);

    const res = await foodController.saveFood({
      id: editingFoodId,
      name,
      brand: brand.trim() || null,
      servingUnit,
      baseQuantity: Number(baseQuantity),
      calories: Number(calories),
      proteinG: Number(proteinG),
      carbsG: toOptionalMacro(carbsG),
      fatG: toOptionalMacro(fatG),
      fiberG: toOptionalMacro(fiberG),
      source,
      isFavorite,
      isAutoDaily,
    });

    setIsSaving(false);

    if (!res.ok) {
      if (res.error.fieldErrors) {
        setErrors(res.error.fieldErrors);
      }
      setSubmitError(res.error.message);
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
            {editingFoodId ? APP_STRINGS.food.editFoodTitle : APP_STRINGS.food.createFoodTitle}
          </Text>
        </View>

        <Pressable
          accessibilityLabel={APP_STRINGS.food.favoritePinTitle}
          accessibilityRole="button"
          onPress={() => setIsFavorite((prev) => !prev)}
          style={styles.iconCircle}
        >
          <Star
            size={18}
            color={isFavorite ? THEME.colors.primary : THEME.colors.onSurfaceMuted}
            fill={isFavorite ? THEME.colors.primary : 'transparent'}
          />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          <FormField
            label="Food Name"
            placeholder="e.g., Soy chunks"
            value={name}
            onChangeText={setName}
            error={errors.name}
          />
          <FormField
            label="Brand (optional)"
            placeholder="e.g., Nutrela"
            value={brand}
            onChangeText={setBrand}
            error={errors.brand}
          />

          <View style={styles.row}>
            <View style={styles.half}>
              <FormField
                label="Base Quantity"
                keyboardType="decimal-pad"
                value={baseQuantity}
                onChangeText={setBaseQuantity}
                error={errors.baseQuantity}
              />
            </View>
            <View style={styles.half}>
              <FormField
                label="Serving Unit"
                value={servingUnit}
                onChangeText={setServingUnit}
                error={errors.servingUnit}
                placeholder="g"
              />
            </View>
          </View>

          <View style={styles.chipsWrap}>
            {SERVING_UNITS.map((unit) => {
              const selected = servingUnit === unit;
              return (
                <Pressable
                  key={unit}
                  onPress={() => setServingUnit(unit)}
                  style={[styles.chip, selected && styles.chipSelected]}
                >
                  <Text style={[styles.chipText, selected && styles.chipTextSelected]}>{unit}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Nutrition per Base Serving</Text>
          <View style={styles.row}>
            <View style={styles.half}>
              <FormField
                label="Calories (kcal)"
                keyboardType="number-pad"
                value={calories}
                onChangeText={setCalories}
                error={errors.calories}
                placeholder="340"
              />
            </View>
            <View style={styles.half}>
              <FormField
                label="Protein (g)"
                keyboardType="decimal-pad"
                value={proteinG}
                onChangeText={setProteinG}
                error={errors.proteinG}
                placeholder="50"
              />
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.third}>
              <FormField
                label="Carbs (g, opt)"
                keyboardType="decimal-pad"
                value={carbsG}
                onChangeText={setCarbsG}
                error={errors.carbsG}
              />
            </View>
            <View style={styles.third}>
              <FormField
                label="Fat (g, opt)"
                keyboardType="decimal-pad"
                value={fatG}
                onChangeText={setFatG}
                error={errors.fatG}
              />
            </View>
            <View style={styles.third}>
              <FormField
                label="Fiber (g, opt)"
                keyboardType="decimal-pad"
                value={fiberG}
                onChangeText={setFiberG}
                error={errors.fiberG}
              />
            </View>
          </View>
          <Text style={styles.helperText}>{APP_STRINGS.food.noMacroDataNotice}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Data Source</Text>
          <View style={styles.chipsWrap}>
            {FOOD_SOURCES.map((sourceKey) => {
              const selected = source === sourceKey;
              return (
                <Pressable
                  key={sourceKey}
                  onPress={() => setSource(sourceKey)}
                  style={[styles.chip, selected && styles.chipSelected]}
                >
                  <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
                    {APP_STRINGS.labels.foodSources[sourceKey]}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <View style={styles.switchRow}>
            <View style={styles.switchCopy}>
              <Text style={styles.switchTitle}>{APP_STRINGS.food.favoritePinTitle}</Text>
              <Text style={styles.switchSub}>{APP_STRINGS.food.favoritePinSubtitle}</Text>
            </View>
            <Switch
              value={isFavorite}
              onValueChange={setIsFavorite}
              trackColor={{ false: THEME.colors.border, true: THEME.colors.primary }}
            />
          </View>

          <View style={styles.switchRow}>
            <View style={styles.switchCopy}>
              <Text style={styles.switchTitle}>{APP_STRINGS.food.autoDailyTitle}</Text>
              <Text style={styles.switchSub}>{APP_STRINGS.food.autoDailySubtitle}</Text>
            </View>
            <Switch
              value={isAutoDaily}
              onValueChange={setIsAutoDaily}
              trackColor={{ false: THEME.colors.border, true: THEME.colors.primary }}
            />
          </View>
        </View>

        {submitError ? <Text style={styles.errorBanner}>{submitError}</Text> : null}
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          accessibilityRole="button"
          disabled={isSaving}
          onPress={() => void handleSave()}
          style={[styles.saveBtn, isSaving && styles.disabled]}
        >
          <Text style={styles.saveBtnText}>{APP_STRINGS.food.saveFoodCta}</Text>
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
  sectionTitle: {
    ...THEME.typography.titleMd,
    color: THEME.colors.onSurface,
  },
  row: {
    flexDirection: 'row',
    gap: THEME.spacing.sm,
  },
  half: {
    flex: 1,
  },
  third: {
    flex: 1,
  },
  chipsWrap: {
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
  helperText: {
    ...THEME.typography.bodySm,
    color: THEME.colors.onSurfaceMuted,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: THEME.spacing.md,
  },
  switchCopy: {
    flex: 1,
    gap: 2,
  },
  switchTitle: {
    ...THEME.typography.titleSm,
    color: THEME.colors.onSurface,
  },
  switchSub: {
    ...THEME.typography.bodySm,
    color: THEME.colors.onSurfaceMuted,
  },
  errorBanner: {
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
