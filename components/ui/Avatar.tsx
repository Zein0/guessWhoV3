import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { colors, radius, typography } from '../../constants/theme';

interface AvatarProps {
  name: string;
  size?: number;
  style?: ViewStyle;
  testID?: string;
}

export function Avatar({ name, size = 40, style, testID }: AvatarProps) {
  const initials = name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const containerStyle = {
    width: size,
    height: size,
    borderRadius: size / 2,
  };

  const fontSize = size * 0.38;

  return (
    <View style={[styles.container, containerStyle, style]} testID={testID}>
      <Text style={[styles.initials, { fontSize }]}>{initials}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.accentSoft,
    borderWidth: 1,
    borderColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    ...typography.body,
    fontWeight: '700',
    color: colors.accent,
  },
});
