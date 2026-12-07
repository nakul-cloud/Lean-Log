import React, { useCallback, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ArrowLeft, Plus, Search, Star, Trash2 } from 'lucide-react-native';

import { APP_STRINGS } from '../../config/strings';
import { THEME } from '../../config/theme';
import { foodController } from '../../controllers/foodController';
import type { RootStackParamList } from '../../routes/types';
import type { FoodDTO } from '../../services/nutritionService';

export function SavedFoodsScreen(): React.ReactElement {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [foods, setFoods] = useState<FoodDTO[]>([]);
  const [search, setSearch] = useState('');

  const loadFoods = useCallback(async (query?: string) => {
    const res = await foodController.listSavedFoods(query);
    if (res.ok) {
      setFoods(res.data);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      void loadFoods(search);
    }, [loadFoods, search])
  );

  const handleToggleFavorite = async (foodId: string): Promise<void> => {
    const res = await foodController.toggleFavorite(foodId);
    if (res.ok) {
      await loadFoods(search);
    }
  };

  const handleDelete = (food: FoodDTO): void => {
    Alert.alert('Remove Saved Food', `Remove "${food.name}" from saved foods?`, [
      { text: APP_STRINGS.food.cancel, style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () => {
          void foodController.deleteFood(food.id).then(() => loadFoods(search));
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
          <Text style={styles.headerTitle}>{APP_STRINGS.food.savedFoodsTitle}</Text>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('CreateFood')}
          style={styles.createButton}
        >
          <Plus size={16} color={THEME.colors.onPrimary} />
          <Text style={styles.createButtonText}>New Food</Text>
        </Pressable>
      </View>

      <View style={styles.searchWrapContainer}>
        <View style={styles.searchBox}>
          <Search size={16} color={THEME.colors.onSurfaceMuted} />
          <TextInput
            style={styles.searchInput}
            placeholder={APP_STRINGS.food.searchFoodsPlaceholder}
            placeholderTextColor={THEME.colors.onSurfaceMuted}
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.listContent}>
        {foods.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>{APP_STRINGS.food.noSavedFoods}</Text>
          </View>
        ) : (
          foods.map((food) => (
            <Pressable
              key={food.id}
              accessibilityRole="button"
              onPress={() => navigation.navigate('CreateFood', { foodId: food.id })}
              style={styles.cardRow}
            >
              <Pressable
                accessibilityLabel={`Toggle favorite for ${food.name}`}
                accessibilityRole="button"
                hitSlop={8}
                onPress={() => void handleToggleFavorite(food.id)}
              >
                <Star
                  size={18}
                  color={food.isFavorite ? THEME.colors.primary : THEME.colors.onSurfaceMuted}
                  fill={food.isFavorite ? THEME.colors.primary : 'transparent'}
                />
              </Pressable>

              <View style={styles.cardMain}>
                <Text style={styles.foodName}>
                  {food.name}
                  {food.brand ? ` (${food.brand})` : ''}
                </Text>
                <Text style={styles.foodMeta}>
                  {food.calories} kcal • {food.proteinG}g P per {food.baseQuantity}{' '}
                  {food.servingUnit} • {food.proteinPer100Kcal}g/100 kcal
                </Text>
              </View>

              <Pressable
                accessibilityLabel={`Remove ${food.name}`}
                accessibilityRole="button"
                hitSlop={8}
                onPress={() => handleDelete(food)}
              >
                <Trash2 size={16} color={THEME.colors.onSurfaceMuted} />
              </Pressable>
            </Pressable>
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
  searchWrapContainer: {
    paddingHorizontal: THEME.spacing.pageMargin,
    paddingTop: THEME.spacing.md,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: THEME.spacing.sm,
    backgroundColor: THEME.colors.surface,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.radii.default,
    paddingHorizontal: THEME.spacing.md,
  },
  searchInput: {
    flex: 1,
    ...THEME.typography.bodyMd,
    color: THEME.colors.onSurface,
    paddingVertical: THEME.spacing.sm + 2,
  },
  listContent: {
    padding: THEME.spacing.pageMargin,
    gap: THEME.spacing.sm,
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
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    padding: THEME.spacing.md,
    gap: THEME.spacing.md,
  },
  cardMain: {
    flex: 1,
    gap: 2,
  },
  foodName: {
    ...THEME.typography.titleSm,
    color: THEME.colors.onSurface,
  },
  foodMeta: {
    ...THEME.typography.bodySm,
    ...THEME.tabularNums,
    color: THEME.colors.onSurfaceMuted,
  },
});
