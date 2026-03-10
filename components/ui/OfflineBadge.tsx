import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../../constants/theme';

export function OfflineBadge() {
  return (
    <View style={styles.badge}>
      <Text style={styles.label}>OFFLINE</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingVertical: spacing.xs / 2,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.sm,
    backgroundColor: colors.warning + '22',
    borderWidth: 1,
    borderColor: colors.warning,
    alignSelf: 'flex-start',
  },
  label: {
    ...typography.caption,
    color: colors.warning,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
