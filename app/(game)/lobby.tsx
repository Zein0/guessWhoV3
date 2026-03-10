import React, { useEffect } from 'react';
import { StyleSheet, Text, View, SafeAreaView, Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { colors, spacing, typography } from '../../constants/theme';
import { GameCodeDisplay } from '../../components/game/GameCodeDisplay';
import { Button } from '../../components/ui/Button';
import { useGameSocket } from '../../hooks/useGameSocket';
import { useGameStore } from '../../store/gameStore';

function PulsingDots() {
  const dot1 = useSharedValue(0.3);
  const dot2 = useSharedValue(0.3);
  const dot3 = useSharedValue(0.3);

  useEffect(() => {
    const animate = (sv: typeof dot1, delay: number) => {
      sv.value = withRepeat(
        withSequence(
          withTiming(1, { duration: 400 }),
          withTiming(0.3, { duration: 400 }),
        ),
        -1,
        false,
      );
      // Start with delay by initial value animation
    };
    animate(dot1, 0);
    setTimeout(() => animate(dot2, 200), 200);
    setTimeout(() => animate(dot3, 400), 400);
  }, [dot1, dot2, dot3]);

  const d1Style = useAnimatedStyle(() => ({ opacity: dot1.value }));
  const d2Style = useAnimatedStyle(() => ({ opacity: dot2.value }));
  const d3Style = useAnimatedStyle(() => ({ opacity: dot3.value }));

  return (
    <View style={styles.dotsRow}>
      <Animated.View style={[styles.dot, d1Style]} />
      <Animated.View style={[styles.dot, d2Style]} />
      <Animated.View style={[styles.dot, d3Style]} />
    </View>
  );
}

export default function LobbyScreen() {
  const router = useRouter();
  const { send, disconnect } = useGameSocket();
  const { gameCode, opponentName, status } = useGameStore();

  useEffect(() => {
    if (status === 'playing') {
      router.replace('/(game)/game');
    }
  }, [status, router]);

  const handleCancel = () => {
    send({ type: 'LEAVE_GAME' });
    disconnect();
    router.back();
  };

  return (
    <SafeAreaView style={styles.container} testID="lobby-screen">
      <View style={styles.content}>
        <Text style={styles.title}>Waiting for Opponent</Text>
        <Text style={styles.subtitle}>Share this code with your friend</Text>

        {gameCode && (
          <View style={styles.codeSection}>
            <GameCodeDisplay code={gameCode} testID="lobby-code" />
          </View>
        )}

        {opponentName ? (
          <View style={styles.opponentJoined}>
            <Text style={styles.opponentText}>
              {opponentName} joined! Starting game...
            </Text>
          </View>
        ) : (
          <View style={styles.waitingSection}>
            <PulsingDots />
            <Text style={styles.waitingText}>Waiting for opponent to join...</Text>
          </View>
        )}

        <View style={styles.cancelSection}>
          <Button
            label="Cancel"
            variant="ghost"
            onPress={handleCancel}
            testID="lobby-cancel-btn"
          />
        </View>
      </View>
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
  title: {
    ...typography.h2,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: -spacing.md,
  },
  codeSection: {
    width: '100%',
    alignItems: 'center',
  },
  waitingSection: {
    alignItems: 'center',
    gap: spacing.md,
  },
  dotsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.accent,
  },
  waitingText: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: 'center',
  },
  opponentJoined: {
    backgroundColor: colors.success + '22',
    borderWidth: 1,
    borderColor: colors.success,
    borderRadius: 12,
    padding: spacing.md,
  },
  opponentText: {
    ...typography.body,
    color: colors.success,
    textAlign: 'center',
    fontWeight: '600',
  },
  cancelSection: {
    width: '100%',
  },
});
