import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  Pressable,
  Dimensions,
} from 'react-native';
import { BaseModal } from '../modals/BaseModal';
import { Button } from '../ui/Button';
import { colors, radius, spacing, typography } from '../../constants/theme';
import { Character } from '../../types/board';

const SCREEN_WIDTH = Dimensions.get('window').width;
const CARD_SIZE = (SCREEN_WIDTH - spacing.lg * 2 - spacing.md * 4 - spacing.sm * 4) / 3;

interface GuessModalProps {
  visible: boolean;
  characters: Character[];
  eliminatedIds: string[];
  onGuess: (character: Character) => void;
  onClose: () => void;
  loading?: boolean;
}

export function GuessModal({
  visible,
  characters,
  eliminatedIds,
  onGuess,
  onClose,
  loading = false,
}: GuessModalProps) {
  const [selected, setSelected] = useState<Character | null>(null);

  const handleConfirm = () => {
    if (selected) {
      onGuess(selected);
      setSelected(null);
    }
  };

  const handleClose = () => {
    setSelected(null);
    onClose();
  };

  const activeCharacters = characters.filter((c) => !eliminatedIds.includes(c.id));

  return (
    <BaseModal visible={visible} onClose={handleClose} testID="guess-modal">
      <Text style={styles.title}>Make a Guess</Text>
      <Text style={styles.subtitle}>
        Choose carefully — a wrong guess ends the game immediately!
      </Text>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.grid}>
          {activeCharacters.map((char) => (
            <Pressable
              key={char.id}
              style={[
                styles.card,
                selected?.id === char.id && styles.cardSelected,
              ]}
              onPress={() => setSelected(char)}
              testID={`guess-card-${char.id}`}
            >
              <Image
                source={{ uri: char.imageUrl }}
                style={styles.image}
                resizeMode="cover"
              />
              <Text style={styles.name} numberOfLines={1}>
                {char.name}
              </Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      <View style={styles.actions}>
        <View style={styles.cancelWrapper}>
          <Button label="Cancel" variant="ghost" onPress={handleClose} />
        </View>
        <View style={styles.guessWrapper}>
          <Button
            label={selected ? `Guess ${selected.name}` : 'Select a character'}
            variant="primary"
            onPress={handleConfirm}
            disabled={!selected}
            loading={loading}
            testID="guess-confirm-btn"
          />
        </View>
      </View>
    </BaseModal>
  );
}

const styles = StyleSheet.create({
  title: {
    ...typography.h3,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.caption,
    color: colors.danger,
    marginBottom: spacing.md,
  },
  scroll: {
    maxHeight: 280,
    marginBottom: spacing.md,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  card: {
    width: CARD_SIZE,
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: colors.surfaceRaised,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardSelected: {
    borderColor: colors.accent,
    borderWidth: 2,
  },
  image: {
    width: '100%',
    height: CARD_SIZE,
  },
  name: {
    ...typography.caption,
    color: colors.textPrimary,
    textAlign: 'center',
    paddingVertical: spacing.xs,
    paddingHorizontal: 2,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  cancelWrapper: {
    flex: 1,
  },
  guessWrapper: {
    flex: 2,
  },
});
