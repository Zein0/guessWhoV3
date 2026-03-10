import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TextInput,
  Pressable,
} from 'react-native';
import { useRouter } from 'expo-router';
import { colors, radius, spacing, typography } from '../../constants/theme';
import { Button } from '../../components/ui/Button';
import { useGameStore } from '../../store/gameStore';

export default function OfflineSetupScreen() {
  const router = useRouter();
  const { board, setMyName, setOpponentName, setMode, setStatus, setCurrentTurn } = useGameStore();

  const [player1, setPlayer1] = useState('');
  const [player2, setPlayer2] = useState('');

  const isReady = player1.trim().length > 0 && player2.trim().length > 0 && board.length > 0;

  const handleStart = () => {
    setMode('offline');
    setMyName(player1.trim());
    setOpponentName(player2.trim());
    setCurrentTurn('me');
    setStatus('selecting');
    router.push('/(offline)/ready-screen');
  };

  return (
    <SafeAreaView style={styles.container} testID="offline-setup-screen">
      <Pressable style={styles.backBtn} onPress={() => router.back()}>
        <Text style={styles.backText}>← Back</Text>
      </Pressable>

      <View style={styles.content}>
        <Text style={styles.title}>Offline Setup</Text>
        <Text style={styles.subtitle}>
          Two players, one phone. Pass the phone between turns.
        </Text>

        <View style={styles.form}>
          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Player 1 Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter name..."
              placeholderTextColor={colors.textMuted}
              value={player1}
              onChangeText={setPlayer1}
              maxLength={20}
              testID="player1-input"
              autoCapitalize="words"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Player 2 Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter name..."
              placeholderTextColor={colors.textMuted}
              value={player2}
              onChangeText={setPlayer2}
              maxLength={20}
              testID="player2-input"
              autoCapitalize="words"
            />
          </View>

          {board.length === 0 && (
            <Pressable
              style={styles.boardSelector}
              onPress={() => router.push('/(game)/board-select')}
              testID="select-board-btn"
            >
              <Text style={styles.boardSelectorText}>Tap to select a board →</Text>
            </Pressable>
          )}

          {board.length > 0 && (
            <View style={styles.boardSelected}>
              <Text style={styles.boardSelectedText}>
                ✓ Board selected ({board.length} characters)
              </Text>
              <Pressable onPress={() => router.push('/(game)/board-select')}>
                <Text style={styles.changeBoard}>Change</Text>
              </Pressable>
            </View>
          )}
        </View>

        <Button
          label="Start Game"
          variant="primary"
          onPress={handleStart}
          disabled={!isReady}
          testID="start-game-btn"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  backBtn: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  backText: {
    ...typography.body,
    color: colors.accent,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    gap: spacing.xl,
  },
  title: {
    ...typography.h1,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: -spacing.md,
  },
  form: {
    gap: spacing.lg,
    flex: 1,
  },
  field: {
    gap: spacing.sm,
  },
  fieldLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  input: {
    backgroundColor: colors.surfaceRaised,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.textPrimary,
    padding: spacing.md,
    ...typography.body,
  },
  boardSelector: {
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.accent,
    borderStyle: 'dashed',
    padding: spacing.lg,
    alignItems: 'center',
  },
  boardSelectorText: {
    ...typography.body,
    color: colors.accent,
  },
  boardSelected: {
    backgroundColor: colors.accentSoft,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.accent + '66',
    padding: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  boardSelectedText: {
    ...typography.body,
    color: colors.accent,
    fontWeight: '500',
  },
  changeBoard: {
    ...typography.caption,
    color: colors.accent,
    textDecorationLine: 'underline',
  },
});
