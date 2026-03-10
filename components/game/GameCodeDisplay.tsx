import React, { useEffect, useRef } from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import * as Clipboard from 'expo-clipboard';
import { colors, radius, spacing, typography } from '../../constants/theme';
import { springConfig } from '../../constants/animations';
import { useAlertModal } from '../modals/AlertModal';

interface GameCodeDisplayProps {
  code: string;
  testID?: string;
}

function AnimatedCharacter({ char, index }: { char: string; index: number }) {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(12);

  useEffect(() => {
    opacity.value = withDelay(index * 80, withTiming(1, { duration: 300 }));
    translateY.value = withDelay(index * 80, withSpring(0, springConfig));
  }, [char, index, opacity, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.Text style={[styles.codeChar, animatedStyle]}>{char}</Animated.Text>
  );
}

export function GameCodeDisplay({ code, testID }: GameCodeDisplayProps) {
  const { show } = useAlertModal();

  const handleCopy = async () => {
    await Clipboard.setStringAsync(code);
    show({ title: 'Copied!', message: 'Game code copied to clipboard.' });
  };

  return (
    <View style={styles.container} testID={testID}>
      <Text style={styles.label}>Game Code</Text>
      <Pressable onPress={handleCopy} style={styles.codeRow} testID="game-code-copy">
        <View style={styles.codeBox}>
          {code.split('').map((char, i) => (
            <AnimatedCharacter key={`${char}-${i}`} char={char} index={i} />
          ))}
        </View>
        <Text style={styles.copyHint}>Tap to copy</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  label: {
    ...typography.caption,
    color: colors.textSecondary,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
  },
  codeRow: {
    alignItems: 'center',
    gap: spacing.xs,
  },
  codeBox: {
    flexDirection: 'row',
    gap: spacing.sm,
    backgroundColor: colors.surfaceRaised,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  codeChar: {
    fontFamily: 'SpaceMono',
    fontSize: 32,
    color: colors.accent,
    letterSpacing: 2,
  },
  copyHint: {
    ...typography.caption,
    color: colors.textMuted,
  },
});
