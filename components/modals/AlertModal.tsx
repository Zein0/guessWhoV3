import React, { createContext, useCallback, useContext, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BaseModal } from './BaseModal';
import { Button } from '../ui/Button';
import { colors, spacing, typography } from '../../constants/theme';

interface AlertOptions {
  title: string;
  message: string;
  buttonLabel?: string;
  onClose?: () => void;
}

interface AlertContextValue {
  show: (options: AlertOptions) => void;
}

const AlertContext = createContext<AlertContextValue | null>(null);

export function AlertModalProvider({ children }: { children: React.ReactNode }) {
  const [options, setOptions] = useState<AlertOptions | null>(null);
  const [visible, setVisible] = useState(false);

  const show = useCallback((opts: AlertOptions) => {
    setOptions(opts);
    setVisible(true);
  }, []);

  const handleClose = useCallback(() => {
    setVisible(false);
    options?.onClose?.();
  }, [options]);

  return (
    <AlertContext.Provider value={{ show }}>
      {children}
      <BaseModal visible={visible} onClose={handleClose} testID="alert-modal">
        <Text style={styles.title}>{options?.title}</Text>
        <Text style={styles.message}>{options?.message}</Text>
        <View style={styles.action}>
          <Button
            label={options?.buttonLabel ?? 'OK'}
            variant="primary"
            onPress={handleClose}
            testID="alert-modal-ok"
          />
        </View>
      </BaseModal>
    </AlertContext.Provider>
  );
}

export function useAlertModal() {
  const ctx = useContext(AlertContext);
  if (!ctx) {
    throw new Error('useAlertModal must be used inside AlertModalProvider');
  }
  return ctx;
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
  action: {
    width: '100%',
  },
});
