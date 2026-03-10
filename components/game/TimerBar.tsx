import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { colors } from '../../constants/theme';

interface TimerBarProps {
  duration: number;
  running: boolean;
  onExpire?: () => void;
}

export function TimerBar({ duration, running, onExpire }: TimerBarProps) {
  const progress = useSharedValue(1);

  useEffect(() => {
    if (running) {
      progress.value = 1;
      progress.value = withTiming(0, {
        duration,
        easing: Easing.linear,
      });

      const timer = setTimeout(() => {
        onExpire?.();
      }, duration);

      return () => clearTimeout(timer);
    } else {
      progress.value = 1;
    }
  }, [running, duration, onExpire, progress]);

  const barStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
    backgroundColor:
      progress.value > 0.5 ? colors.success : progress.value > 0.2 ? colors.warning : colors.danger,
  }));

  return (
    <View style={styles.track} testID="timer-bar">
      <Animated.View style={[styles.fill, barStyle]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 4,
    backgroundColor: colors.border,
    borderRadius: 2,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 2,
  },
});
