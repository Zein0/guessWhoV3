import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BaseModal } from './BaseModal';
import { Button } from '../ui/Button';
import { colors, spacing, typography } from '../../constants/theme';

interface ConfirmModalProps {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  dangerous?: boolean;
  testID?: string;
}

export function ConfirmModal({
  visible,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  onConfirm,
  onCancel,
  dangerous = false,
  testID,
}: ConfirmModalProps) {
  return (
    <BaseModal visible={visible} onClose={onCancel} testID={testID}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      <View style={styles.actions}>
        <View style={styles.cancelWrapper}>
          <Button
            label={cancelLabel}
            variant="ghost"
            onPress={onCancel}
            testID={testID ? `${testID}-cancel` : undefined}
          />
        </View>
        <View style={styles.confirmWrapper}>
          <Button
            label={confirmLabel}
            variant={dangerous ? 'danger' : 'primary'}
            onPress={onConfirm}
            testID={testID ? `${testID}-confirm` : undefined}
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
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  message: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  cancelWrapper: {
    flex: 1,
  },
  confirmWrapper: {
    flex: 1,
  },
});
