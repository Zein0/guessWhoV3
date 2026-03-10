import React, { useState } from 'react';
import { StyleSheet, Text, View, SafeAreaView, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, radius, spacing, typography } from '../../constants/theme';
import { Button } from '../../components/ui/Button';
import { usePurchases } from '../../hooks/usePurchases';
import { useAlertModal } from '../../components/modals/AlertModal';
import { useUserStore } from '../../store/userStore';

export default function AboutScreen() {
  const router = useRouter();
  const { restorePurchases, isPremium } = usePurchases();
  const { show } = useAlertModal();
  const { playerName, setPlayerName } = useUserStore();
  const [restoring, setRestoring] = useState(false);

  const handleRestore = async () => {
    setRestoring(true);
    const success = await restorePurchases();
    setRestoring(false);

    if (success) {
      show({ title: 'Restored!', message: 'Your premium subscription has been restored.' });
    } else {
      show({ title: 'Not Found', message: 'No active subscription found for this account.' });
    }
  };

  return (
    <SafeAreaView style={styles.container} testID="about-screen">
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} testID="back-btn">
          <Text style={styles.backBtn}>← Back</Text>
        </Pressable>
        <Text style={styles.title}>Settings</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Subscription Status */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>SUBSCRIPTION</Text>
          <View style={styles.card}>
            <View style={styles.cardRow}>
              <Text style={styles.cardLabel}>Status</Text>
              <View style={[styles.statusBadge, isPremium ? styles.premiumBadge : styles.freeBadge]}>
                <Text style={[styles.statusText, isPremium ? styles.premiumText : styles.freeText]}>
                  {isPremium ? 'PREMIUM' : 'FREE'}
                </Text>
              </View>
            </View>
          </View>
          <Button
            label={restoring ? 'Restoring...' : 'Restore Purchases'}
            variant="secondary"
            onPress={handleRestore}
            loading={restoring}
            testID="restore-btn"
          />
          {!isPremium && (
            <Button
              label="Upgrade to Premium"
              variant="primary"
              onPress={() => router.push('/(premium)/paywall')}
              testID="upgrade-btn"
            />
          )}
        </View>

        {/* Legal */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>LEGAL</Text>
          <View style={styles.card}>
            <Pressable
              style={styles.linkRow}
              onPress={() => router.push('/(legal)/privacy-policy')}
              testID="privacy-link"
            >
              <Text style={styles.linkText}>Privacy Policy</Text>
              <Text style={styles.arrow}>→</Text>
            </Pressable>
            <View style={styles.divider} />
            <Pressable
              style={styles.linkRow}
              onPress={() => router.push('/(legal)/terms-of-service')}
              testID="terms-link"
            >
              <Text style={styles.linkText}>Terms of Service</Text>
              <Text style={styles.arrow}>→</Text>
            </Pressable>
          </View>
        </View>

        {/* About */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>ABOUT</Text>
          <View style={styles.card}>
            <View style={styles.cardRow}>
              <Text style={styles.cardLabel}>Version</Text>
              <Text style={styles.cardValue}>1.0.0</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.cardRow}>
              <Text style={styles.cardLabel}>App</Text>
              <Text style={styles.cardValue}>Guess Who</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backBtn: {
    ...typography.body,
    color: colors.accent,
    marginBottom: spacing.sm,
  },
  title: {
    ...typography.h2,
    color: colors.textPrimary,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    gap: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  section: {
    gap: spacing.md,
  },
  sectionLabel: {
    ...typography.caption,
    color: colors.textMuted,
    letterSpacing: 1.5,
    fontWeight: '600',
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
  },
  cardLabel: {
    ...typography.body,
    color: colors.textPrimary,
  },
  cardValue: {
    ...typography.body,
    color: colors.textSecondary,
  },
  statusBadge: {
    paddingVertical: 2,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  premiumBadge: {
    backgroundColor: colors.accent + '22',
    borderColor: colors.accent,
  },
  freeBadge: {
    backgroundColor: colors.border,
    borderColor: colors.textMuted,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  premiumText: {
    color: colors.accent,
  },
  freeText: {
    color: colors.textMuted,
  },
  linkRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
  },
  linkText: {
    ...typography.body,
    color: colors.textPrimary,
  },
  arrow: {
    ...typography.body,
    color: colors.textMuted,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginLeft: spacing.md,
  },
});
