import React, { useState } from 'react';
import { StyleSheet, Text, View, Modal, ScrollView, SafeAreaView } from 'react-native';
import { Character } from '../../types/board';
import { BoardSize } from '../../constants/boardSizes';
import { colors, spacing, typography, radius } from '../../constants/theme';
import { Button } from '../ui/Button';
import { BoardGrid } from './BoardGrid';

interface CharacterSelectModalProps {
  visible: boolean;
  characters: Character[];
  boardSize: BoardSize;
  playerName: string;
  onSelect: (character: Character) => void;
  testID?: string;
}

export function CharacterSelectModal({
  visible,
  characters,
  boardSize,
  playerName,
  onSelect,
  testID,
}: CharacterSelectModalProps) {
  const [selected, setSelected] = useState<Character | null>(null);

  const handleConfirm = () => {
    if (selected) {
      onSelect(selected);
      setSelected(null);
    }
  };

  return (
    <Modal visible={visible} animationType="slide" statusBarTranslucent testID={testID}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>{playerName}, pick your character</Text>
          <Text style={styles.subtitle}>This is who your opponent will try to guess</Text>
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <BoardGrid
            characters={characters}
            boardSize={boardSize}
            onCardSelect={setSelected}
            selectionMode
            testID="character-select-grid"
          />
        </ScrollView>

        {selected && (
          <View style={styles.selectionInfo}>
            <Text style={styles.selectionLabel}>Selected: {selected.name}</Text>
          </View>
        )}

        <View style={styles.footer}>
          <Button
            label={selected ? `I'm ${selected.name}!` : 'Tap a character to select'}
            variant="primary"
            onPress={handleConfirm}
            disabled={!selected}
            testID="character-select-confirm"
          />
        </View>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    ...typography.h2,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: spacing.md,
  },
  selectionInfo: {
    backgroundColor: colors.accentSoft,
    borderTopWidth: 1,
    borderTopColor: colors.accent,
    padding: spacing.md,
    alignItems: 'center',
  },
  selectionLabel: {
    ...typography.body,
    color: colors.accent,
    fontWeight: '600',
  },
  footer: {
    padding: spacing.lg,
    paddingBottom: spacing.xl,
  },
});
