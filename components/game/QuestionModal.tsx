import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { BaseModal } from '../modals/BaseModal';
import { Button } from '../ui/Button';
import { colors, radius, spacing, typography } from '../../constants/theme';

interface QuestionModalProps {
  visible: boolean;
  onAsk: (question: string) => void;
  onClose: () => void;
  loading?: boolean;
}

export function QuestionModal({ visible, onAsk, onClose, loading = false }: QuestionModalProps) {
  const [question, setQuestion] = useState('');

  const handleAsk = () => {
    const trimmed = question.trim();
    if (trimmed) {
      onAsk(trimmed);
      setQuestion('');
    }
  };

  const handleClose = () => {
    setQuestion('');
    onClose();
  };

  return (
    <BaseModal visible={visible} onClose={handleClose} avoidKeyboard testID="question-modal">
      <Text style={styles.title}>Ask a Question</Text>
      <Text style={styles.subtitle}>Ask a yes/no question about your opponent's character</Text>

      <TextInput
        style={styles.input}
        placeholder="Does your character have glasses?"
        placeholderTextColor={colors.textMuted}
        value={question}
        onChangeText={setQuestion}
        multiline
        maxLength={200}
        autoFocus
        testID="question-input"
        returnKeyType="done"
        onSubmitEditing={handleAsk}
      />

      <View style={styles.actions}>
        <View style={styles.cancelWrapper}>
          <Button label="Cancel" variant="ghost" onPress={handleClose} />
        </View>
        <View style={styles.askWrapper}>
          <Button
            label="Ask"
            variant="primary"
            onPress={handleAsk}
            disabled={!question.trim()}
            loading={loading}
            testID="question-ask-btn"
          />
        </View>
      </View>
    </BaseModal>
  );
}

const styles = StyleSheet.create({
  title: {
    ...typography.h3,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  input: {
    backgroundColor: colors.surfaceRaised,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.textPrimary,
    padding: spacing.md,
    ...typography.body,
    minHeight: 80,
    textAlignVertical: 'top',
    marginBottom: spacing.md,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  cancelWrapper: {
    flex: 1,
  },
  askWrapper: {
    flex: 1,
  },
});
