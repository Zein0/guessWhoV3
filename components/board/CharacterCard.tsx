import React, { useEffect } from 'react';
import { StyleSheet, Text, Pressable, Image, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { colors, radius, spacing, typography } from '../../constants/theme';
import { springConfig } from '../../constants/animations';
import { Character } from '../../types/board';

interface CharacterCardProps {
  character: Character;
  eliminated: boolean;
  isSecret?: boolean;
  onPress?: () => void;
  testID?: string;
  cardWidth: number;
  cardHeight: number;
}

export function CharacterCard({
  character,
  eliminated,
  isSecret = false,
  onPress,
  testID,
  cardWidth,
  cardHeight,
}: CharacterCardProps) {
  const flipProgress = useSharedValue(0);
  const pressScale = useSharedValue(1);

  useEffect(() => {
    if (eliminated) {
      flipProgress.value = withSpring(1, springConfig);
    } else {
      flipProgress.value = withSpring(0, springConfig);
    }
  }, [eliminated, flipProgress]);

  const frontStyle = useAnimatedStyle(() => {
    const rotateY = interpolate(flipProgress.value, [0, 1], [0, 180]);
    return {
      transform: [{ rotateY: `${rotateY}deg` }],
      opacity: interpolate(flipProgress.value, [0, 0.5, 1], [1, 0, 0]),
    };
  });

  const backStyle = useAnimatedStyle(() => {
    const rotateY = interpolate(flipProgress.value, [0, 1], [180, 360]);
    return {
      transform: [{ rotateY: `${rotateY}deg` }],
      opacity: interpolate(flipProgress.value, [0, 0.5, 1], [0, 0, 1]),
    };
  });

  const scaleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pressScale.value }],
  }));

  const handlePressIn = () => {
    pressScale.value = withSpring(0.96, springConfig);
  };

  const handlePressOut = () => {
    pressScale.value = withSpring(1, springConfig);
  };

  const containerStyle = {
    width: cardWidth,
    height: cardHeight,
  };

  return (
    <Animated.View style={[scaleStyle, containerStyle]}>
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        testID={testID}
        style={styles.pressable}
      >
        {/* Front face */}
        <Animated.View style={[styles.card, styles.front, frontStyle, containerStyle, isSecret && styles.secretBorder]}>
          <Image
            source={{ uri: character.imageUrl }}
            style={styles.image}
            resizeMode="cover"
          />
          <Text style={styles.name} numberOfLines={1}>
            {character.name}
          </Text>
          {isSecret && <View style={styles.secretIndicator} />}
        </Animated.View>

        {/* Back face (eliminated) */}
        <Animated.View
          style={[
            styles.card,
            styles.back,
            backStyle,
            containerStyle,
            { position: 'absolute', top: 0, left: 0 },
          ]}
        >
          <Image
            source={{ uri: character.imageUrl }}
            style={[styles.image, styles.imageEliminated]}
            resizeMode="cover"
          />
          <View style={styles.crossOverlay} />
          <Text style={[styles.name, styles.nameEliminated]} numberOfLines={1}>
            {character.name}
          </Text>
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  pressable: {
    flex: 1,
  },
  card: {
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: colors.surfaceRaised,
    borderWidth: 1,
    borderColor: colors.border,
    backfaceVisibility: 'hidden',
  },
  front: {},
  back: {
    backgroundColor: colors.cardCrossed,
  },
  secretBorder: {
    borderColor: colors.accent,
    borderWidth: 2,
  },
  image: {
    flex: 1,
    width: '100%',
  },
  imageEliminated: {
    opacity: 0.35,
  },
  crossOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.danger + '15',
  },
  name: {
    ...typography.caption,
    color: colors.textPrimary,
    textAlign: 'center',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.xs,
    backgroundColor: colors.surface + 'CC',
  },
  nameEliminated: {
    color: colors.textMuted,
  },
  secretIndicator: {
    position: 'absolute',
    top: spacing.xs,
    right: spacing.xs,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.accent,
  },
});
