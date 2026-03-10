import React, { useCallback, useState } from 'react';
import { StyleSheet, View, Dimensions } from 'react-native';
import { Character } from '../../types/board';
import { BOARD_SIZES, BoardSize } from '../../constants/boardSizes';
import { spacing } from '../../constants/theme';
import { CharacterCard } from './CharacterCard';
import { ConfirmModal } from '../modals/ConfirmModal';
import { useGameStore } from '../../store/gameStore';

const SCREEN_WIDTH = Dimensions.get('window').width;
const GRID_PADDING = spacing.md * 2;
const CARD_GAP = spacing.xs;

interface BoardGridProps {
  characters: Character[];
  boardSize: BoardSize;
  onCardSelect?: (character: Character) => void;
  selectionMode?: boolean;
  testID?: string;
}

export function BoardGrid({
  characters,
  boardSize,
  onCardSelect,
  selectionMode = false,
  testID,
}: BoardGridProps) {
  const { cols } = BOARD_SIZES[boardSize];
  const { eliminatedIds, eliminateCharacter, undoEliminate, myCharacter } = useGameStore();

  const [pendingCard, setPendingCard] = useState<Character | null>(null);
  const [confirmVisible, setConfirmVisible] = useState(false);

  const totalGap = CARD_GAP * (cols - 1);
  const cardWidth = (SCREEN_WIDTH - GRID_PADDING - totalGap) / cols;
  const cardHeight = cardWidth * 1.25;

  const handleCardPress = useCallback(
    (char: Character) => {
      if (selectionMode) {
        onCardSelect?.(char);
        return;
      }

      if (eliminatedIds.includes(char.id)) {
        undoEliminate(char.id);
        return;
      }

      if (char.id === myCharacter?.id) return;

      setPendingCard(char);
      setConfirmVisible(true);
    },
    [selectionMode, onCardSelect, eliminatedIds, undoEliminate, myCharacter],
  );

  const handleConfirmEliminate = useCallback(() => {
    if (pendingCard) {
      eliminateCharacter(pendingCard.id);
    }
    setConfirmVisible(false);
    setPendingCard(null);
  }, [pendingCard, eliminateCharacter]);

  const handleCancelEliminate = useCallback(() => {
    setConfirmVisible(false);
    setPendingCard(null);
  }, []);

  return (
    <View testID={testID}>
      <View style={[styles.grid, { gap: CARD_GAP }]}>
        {characters.map((char) => (
          <CharacterCard
            key={char.id}
            character={char}
            eliminated={eliminatedIds.includes(char.id)}
            isSecret={char.id === myCharacter?.id}
            onPress={() => handleCardPress(char)}
            testID={`card-${char.id}`}
            cardWidth={cardWidth}
            cardHeight={cardHeight}
          />
        ))}
      </View>

      <ConfirmModal
        visible={confirmVisible}
        title="Eliminate Character?"
        message={`Mark ${pendingCard?.name ?? ''} as eliminated?`}
        confirmLabel="Eliminate"
        cancelLabel="Cancel"
        onConfirm={handleConfirmEliminate}
        onCancel={handleCancelEliminate}
        testID="eliminate-confirm"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.md,
  },
});
