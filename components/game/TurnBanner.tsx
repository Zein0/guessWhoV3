import React, { useEffect } from 'react';
import { StyleSheet, Text } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { colors, spacing, typography, radius } from '../../constants/theme';
import { springConfig } from '../../constants/animations';

interface TurnBannerProps {
  isMyTurn: boolean;
  myName: string;
  opponentName: string;
  visible: boolean;
}

export function TurnBanner({ isMyTurn, myName, opponentName, visible }: TurnBannerProps) {
  const translateY = useSharedValue(-80);
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      translateY.value = withSpring(0, springConfig);
      opacity.value = withTiming(1, { duration: 200 });

      const timer = setTimeout(() => {
        translateY.value = withSpring(-80, springConfig);
        opacity.value = withTiming(0, { duration: 200 });
      }, 2500);

      return () => clearTimeout(timer);
    }
  }, [visible, isMyTurn, translateY, opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  const label = isMyTurn ? `Your turn, ${myName}!` : `${opponentName}'s turn`;
  const bannerColor = isMyTurn ? colors.accent : colors.textMuted;

  return (
    <Animated.View
      style={[styles.banner, animatedStyle, { backgroundColor: bannerColor + 'EE' }]}
      pointerEvents="none"
    >
      <Text style={styles.text}>{label}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  banner: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderBottomLeftRadius: radius.md,
    borderBottomRightRadius: radius.md,
    alignItems: 'center',
  },
  text: {
    ...typography.h3,
    color: colors.textPrimary,
    textAlign: 'center',
  },
});
