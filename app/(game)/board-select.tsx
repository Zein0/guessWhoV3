import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TextInput,
  FlatList,
  Image,
  Pressable,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useBoards, useCategories } from '../../hooks/useBoards';
import { usePurchases } from '../../hooks/usePurchases';
import { colors, radius, spacing, typography } from '../../constants/theme';
import { CategoryPill } from '../../components/ui/CategoryPill';
import { SkeletonLoader } from '../../components/ui/SkeletonLoader';
import { Board } from '../../types/board';
import { useGameStore } from '../../store/gameStore';

const SCREEN_WIDTH = Dimensions.get('window').width;
const CARD_WIDTH = (SCREEN_WIDTH - spacing.lg * 2 - spacing.md) / 2;

export default function BoardSelectScreen() {
  const router = useRouter();
  const { isPremium, openPaywall } = usePurchases();
  const { setBoard } = useGameStore();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  const { data: categoriesData } = useCategories();
  const { data: boardsData, isLoading } = useBoards({
    category: selectedCategory || undefined,
  });

  const categories = [{ id: '', name: 'All', slug: '', boardCount: 0 }, ...(categoriesData ?? [])];

  const boards = boardsData?.boards.filter((b) =>
    b.name.toLowerCase().includes(search.toLowerCase()),
  ) ?? [];

  const handleBoardPress = (board: Board) => {
    if (board.isPremium && !isPremium) {
      openPaywall();
      return;
    }
    setBoard(board.characters);
    router.push('/(offline)/setup');
  };

  const renderSkeleton = () => (
    <View style={styles.skeletonGrid}>
      {Array.from({ length: 6 }).map((_, i) => (
        <SkeletonLoader key={i} width={CARD_WIDTH} height={CARD_WIDTH * 1.4} borderRadius={12} />
      ))}
    </View>
  );

  const renderBoard = ({ item }: { item: Board }) => (
    <Pressable
      style={styles.boardCard}
      onPress={() => handleBoardPress(item)}
      testID={`board-card-${item.id}`}
    >
      {item.thumbnailUrl ? (
        <Image source={{ uri: item.thumbnailUrl }} style={styles.boardThumb} resizeMode="cover" />
      ) : (
        <View style={[styles.boardThumb, styles.boardThumbPlaceholder]}>
          <Text style={styles.placeholderText}>{item.name[0]}</Text>
        </View>
      )}
      <View style={styles.boardInfo}>
        <Text style={styles.boardName} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.boardSize}>{item.size} characters</Text>
      </View>
      {item.isPremium && !isPremium && (
        <View style={styles.lockBadge}>
          <Text style={styles.lockIcon}>🔒</Text>
        </View>
      )}
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container} testID="board-select-screen">
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} testID="back-btn">
          <Text style={styles.backBtn}>← Back</Text>
        </Pressable>
        <Text style={styles.title}>Choose a Board</Text>
      </View>

      <TextInput
        style={styles.searchInput}
        placeholder="Search boards..."
        placeholderTextColor={colors.textMuted}
        value={search}
        onChangeText={setSearch}
        testID="board-search"
      />

      <FlatList
        data={categories}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.categoriesList}
        renderItem={({ item }) => (
          <CategoryPill
            label={item.name}
            selected={selectedCategory === item.id}
            onPress={() => setSelectedCategory(item.id)}
            testID={`category-${item.slug}`}
          />
        )}
        style={styles.categoriesRow}
      />

      {isLoading ? (
        renderSkeleton()
      ) : (
        <FlatList
          data={boards}
          numColumns={2}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.boardsList}
          columnWrapperStyle={styles.boardsRow}
          renderItem={renderBoard}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No boards found</Text>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  backBtn: {
    ...typography.body,
    color: colors.accent,
  },
  title: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  searchInput: {
    marginHorizontal: spacing.lg,
    backgroundColor: colors.surfaceRaised,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.textPrimary,
    padding: spacing.md,
    ...typography.body,
    marginBottom: spacing.sm,
  },
  categoriesRow: {
    marginBottom: spacing.md,
  },
  categoriesList: {
    paddingHorizontal: spacing.lg,
  },
  boardsList: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  boardsRow: {
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  skeletonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  boardCard: {
    width: CARD_WIDTH,
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  boardThumb: {
    width: '100%',
    height: CARD_WIDTH * 1.1,
  },
  boardThumbPlaceholder: {
    backgroundColor: colors.surfaceRaised,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    fontSize: 40,
    fontWeight: '800',
    color: colors.textMuted,
  },
  boardInfo: {
    padding: spacing.sm,
  },
  boardName: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  boardSize: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  lockBadge: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    backgroundColor: colors.overlay,
    borderRadius: radius.sm,
    padding: spacing.xs,
  },
  lockIcon: {
    fontSize: 14,
  },
  emptyText: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.xxl,
  },
});
