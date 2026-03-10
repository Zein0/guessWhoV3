import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { Pressable } from 'react-native';
import { BaseModal } from '../modals/BaseModal';
import { colors, radius, spacing, typography } from '../../constants/theme';
import { springConfig } from '../../constants/animations';

interface AnswerModalProps {
  visible: boolean;
  question: string;
  opponentName: string;
  onAnswer: (answer: 'YES' | 'NO') => void;
  loading?: boolean;
}

function AnswerButton({
  label,
  color,
  onPress,
  testID,
}: {
  label: string;
  color: string;
  onPress: () => void;
  testID?: string;
}) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={animatedStyle}>
      <Pressable
        onPressIn={() => { scale.value = withSpring(0.94, springConfig); }}
        onPressOut={() => { scale.value = withSpring(1, springConfig); }}
        onPress={onPress}
        testID={testID}
        style={[styles.answerBtn, { backgroundColor: color }]}
      >
        <Text style={styles.answerLabel}>{label}</Text>
      </Pressable>
    </Animated.View>
  );
}

export function AnswerModal({
  visible,
  question,
  opponentName,
  onAnswer,
  loading = false,
}: AnswerModalProps) {
  return (
    <BaseModal visible={visible} onClose={() => {}} testID="answer-modal">
      <Text style={styles.prompt}>{opponentName} asks:</Text>
      <Text style={styles.question}>"{question}"</Text>

      {loading ? (
        <Text style={styles.waiting}>Sending answer...</Text>
      ) : (
        <View style={styles.buttons}>
          <View style={styles.btnWrapper}>
            <AnswerButton
              label="YES"
              color={colors.success}
              onPress={() => onAnswer('YES')}
              testID="answer-yes"
            />
          </View>
          <View style={styles.btnWrapper}>
            <AnswerButton
              label="NO"
              color={colors.danger}
              onPress={() => onAnswer('NO')}
              testID="answer-no"
            />
          </View>
        </View>
      )}
    </BaseModal>
  );
}

const styles = StyleSheet.create({
  prompt: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  question: {
    ...typography.h3,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.xl,
    lineHeight: 28,
  },
  buttons: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  btnWrapper: {
    flex: 1,
  },
  answerBtn: {
    borderRadius: radius.lg,
    paddingVertical: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  answerLabel: {
    ...typography.h2,
    color: colors.textPrimary,
    fontWeight: '800',
    letterSpacing: 2,
  },
  waiting: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: 'center',
  },
});
