import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { colors, spacing, typography } from '../../constants/theme';

export function ReconnectingOverlay() {
  const opacity = useSharedValue(0.4);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 600 }),
        withTiming(0.4, { duration: 600 }),
      ),
      -1,
    );
  }, [opacity]);

  const animatedDot = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <View style={styles.overlay} testID="reconnecting-overlay">
      <View style={styles.card}>
        <Animated.Text style={[styles.dots, animatedDot]}>●●●</Animated.Text>
        <Text style={styles.title}>Opponent Reconnecting</Text>
        <Text style={styles.subtitle}>Please wait while your opponent reconnects...</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 999,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: spacing.xl,
    alignItems: 'center',
    gap: spacing.sm,
    maxWidth: 300,
  },
  dots: {
    fontSize: 24,
    color: colors.accent,
    letterSpacing: 4,
    marginBottom: spacing.sm,
  },
  title: {
    ...typography.h3,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
