import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, SafeAreaView, Image } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { colors, radius, spacing, typography } from '../../constants/theme';
import { springConfig } from '../../constants/animations';
import { WinAnimation } from '../../components/lottie/WinAnimation';
import { LoseAnimation } from '../../components/lottie/LoseAnimation';
import { Button } from '../../components/ui/Button';
import { useGameStore } from '../../store/gameStore';

export default function ResultScreen() {
  const router = useRouter();
  const { winner, opponentCharacter, myName, opponentName, stats, resetGame } = useGameStore();

  const [showResult, setShowResult] = useState(false);
  const [showAnimation, setShowAnimation] = useState(true);

  const cardScale = useSharedValue(0.85);
  const cardOpacity = useSharedValue(0);

  const isWinner = winner === 'me';

  useEffect(() => {
    if (showResult) {
      cardOpacity.value = withDelay(200, withTiming(1, { duration: 400 }));
      cardScale.value = withDelay(200, withSpring(1, springConfig));
    }
  }, [showResult, cardOpacity, cardScale]);

  const handleAnimationComplete = () => {
    setShowAnimation(false);
    setShowResult(true);
  };

  const handleHome = () => {
    resetGame();
    router.replace('/');
  };

  const handleRematch = () => {
    resetGame();
    router.replace('/(game)/board-select');
  };

  const cardStyle = useAnimatedStyle(() => ({
    opacity: cardOpacity.value,
    transform: [{ scale: cardScale.value }],
  }));

  const duration = Math.floor((Date.now() - stats.startedAt) / 1000);
  const minutes = Math.floor(duration / 60);
  const seconds = duration % 60;

  return (
    <SafeAreaView style={styles.container} testID="result-screen">
      {showAnimation && (
        isWinner
          ? <WinAnimation onComplete={handleAnimationComplete} />
          : <LoseAnimation onComplete={handleAnimationComplete} />
      )}

      {showResult && (
        <View style={styles.content}>
          <Animated.View style={[styles.resultCard, cardStyle]}>
            <Text style={[styles.resultTitle, isWinner ? styles.winText : styles.loseText]}>
              {isWinner ? 'You Win! 🎉' : 'You Lose'}
            </Text>
            <Text style={styles.resultSubtitle}>
              {isWinner
                ? `You guessed ${opponentName}'s character!`
                : `${opponentName} guessed your character!`}
            </Text>

            {opponentCharacter && (
              <View style={styles.revealSection}>
                <Text style={styles.revealLabel}>Their character was</Text>
                <View style={styles.revealCard}>
                  <Image
                    source={{ uri: opponentCharacter.imageUrl }}
                    style={styles.revealImage}
                    resizeMode="cover"
                  />
                  <Text style={styles.revealName}>{opponentCharacter.name}</Text>
                </View>
              </View>
            )}

            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{stats.turnsPlayed}</Text>
                <Text style={styles.statLabel}>Turns</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{stats.questionsAsked}</Text>
                <Text style={styles.statLabel}>Questions</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{`${minutes}:${seconds.toString().padStart(2, '0')}`}</Text>
                <Text style={styles.statLabel}>Time</Text>
              </View>
            </View>
          </Animated.View>

          <View style={styles.actions}>
            <Button
              label="Rematch"
              variant="primary"
              onPress={handleRematch}
              testID="result-rematch-btn"
            />
            <Button
              label="New Board"
              variant="secondary"
              onPress={() => { resetGame(); router.replace('/(game)/board-select'); }}
              testID="result-new-board-btn"
            />
            <Button
              label="Home"
              variant="ghost"
              onPress={handleHome}
              testID="result-home-btn"
            />
          </View>
        </View>
      )}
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
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
    justifyContent: 'space-between',
  },
  resultCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    alignItems: 'center',
    gap: spacing.lg,
  },
  resultTitle: {
    ...typography.h1,
    textAlign: 'center',
  },
  winText: {
    color: colors.success,
  },
  loseText: {
    color: colors.danger,
  },
  resultSubtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: -spacing.sm,
  },
  revealSection: {
    alignItems: 'center',
    gap: spacing.md,
    width: '100%',
  },
  revealLabel: {
    ...typography.caption,
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  revealCard: {
    borderRadius: radius.lg,
    overflow: 'hidden',
    width: 140,
    backgroundColor: colors.surfaceRaised,
    borderWidth: 1,
    borderColor: colors.accent,
  },
  revealImage: {
    width: '100%',
    height: 140,
  },
  revealName: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '600',
    textAlign: 'center',
    padding: spacing.sm,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    backgroundColor: colors.surfaceRaised,
    borderRadius: radius.md,
    padding: spacing.md,
    width: '100%',
    justifyContent: 'center',
  },
  statItem: {
    alignItems: 'center',
    gap: 2,
  },
  statValue: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  statLabel: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: colors.border,
  },
  actions: {
    gap: spacing.md,
  },
});
