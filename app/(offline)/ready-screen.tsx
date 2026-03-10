import React, { useState } from 'react';
import { StyleSheet, Text, View, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing, typography } from '../../constants/theme';
import { Button } from '../../components/ui/Button';
import { ReadyAnimation } from '../../components/lottie/ReadyAnimation';
import { CharacterSelectModal } from '../../components/board/CharacterSelectModal';
import { useGameStore } from '../../store/gameStore';
import { Character } from '../../types/board';
import { BOARD_SIZES, BoardSize } from '../../constants/boardSizes';

type Phase = 'player1Ready' | 'player1Selecting' | 'player2Ready' | 'player2Selecting' | 'done';

export default function ReadyScreen() {
  const router = useRouter();
  const { board, myName, opponentName, setMyCharacter, setStatus, currentTurn } = useGameStore();

  const [phase, setPhase] = useState<Phase>('player1Ready');
  const [player1Char, setPlayer1Char] = useState<Character | null>(null);
  const [selectModalVisible, setSelectModalVisible] = useState(false);

  const boardSize = (board.length as BoardSize) in BOARD_SIZES
    ? (board.length as BoardSize)
    : 16;

  const currentPlayerName = phase === 'player1Ready' || phase === 'player1Selecting'
    ? myName
    : opponentName;

  const handleReady = () => {
    if (phase === 'player1Ready') {
      setSelectModalVisible(true);
      setPhase('player1Selecting');
    } else if (phase === 'player2Ready') {
      setSelectModalVisible(true);
      setPhase('player2Selecting');
    }
  };

  const handleCharacterSelected = (char: Character) => {
    setSelectModalVisible(false);

    if (phase === 'player1Selecting') {
      setPlayer1Char(char);
      setPhase('player2Ready');
    } else if (phase === 'player2Selecting') {
      setMyCharacter(player1Char!);
      setStatus('playing');
      setPhase('done');
      router.replace('/(game)/game');
    }
  };

  const passingTo = phase === 'player1Ready'
    ? myName
    : phase === 'player2Ready'
    ? opponentName
    : '';

  return (
    <SafeAreaView style={styles.container} testID="ready-screen">
      <View style={styles.content}>
        <Text style={styles.passTo}>Pass the phone to</Text>
        <Text style={styles.playerName}>{passingTo}</Text>

        <ReadyAnimation size={200} />

        <Text style={styles.instruction}>
          {phase === 'player1Ready' || phase === 'player2Ready'
            ? `${passingTo}, tap when you're ready to pick your character`
            : 'Selecting character...'}
        </Text>

        <View style={styles.actionArea}>
          <Button
            label="I'M READY"
            variant="primary"
            onPress={handleReady}
            testID="ready-btn"
          />
        </View>
      </View>

      <CharacterSelectModal
        visible={selectModalVisible}
        characters={board}
        boardSize={boardSize}
        playerName={currentPlayerName}
        onSelect={handleCharacterSelected}
        testID="character-select-modal"
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    gap: spacing.xl,
  },
  passTo: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  playerName: {
    ...typography.h1,
    color: colors.accent,
    textAlign: 'center',
    marginTop: -spacing.md,
  },
  instruction: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: -spacing.md,
    paddingHorizontal: spacing.lg,
  },
  actionArea: {
    width: '100%',
  },
});
