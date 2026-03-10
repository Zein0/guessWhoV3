import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  Pressable,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { PurchasesPackage } from 'react-native-purchases';
import { colors, radius, spacing, typography } from '../../constants/theme';
import { Button } from '../../components/ui/Button';
import { usePurchases } from '../../hooks/usePurchases';
import { useAlertModal } from '../../components/modals/AlertModal';

const FEATURES = [
  { icon: '🎮', label: 'Online multiplayer with friends' },
  { icon: '🎨', label: 'All board categories & themes' },
  { icon: '🖼️', label: 'Create unlimited custom boards' },
  { icon: '🔄', label: 'Restore purchases anytime' },
];

export default function PaywallScreen() {
  const router = useRouter();
  const { getOfferings, purchasePackage, restorePurchases, isPremium } = usePurchases();
  const { show } = useAlertModal();

  const [offerings, setOfferings] = useState<PurchasesPackage[] | null>(null);
  const [loadingPackage, setLoadingPackage] = useState<string | null>(null);
  const [restoreLoading, setRestoreLoading] = useState(false);

  useEffect(() => {
    getOfferings().then((result) => {
      if (result?.current?.availablePackages) {
        setOfferings(result.current.availablePackages);
      }
    });
  }, [getOfferings]);

  useEffect(() => {
    if (isPremium) {
      router.back();
    }
  }, [isPremium, router]);

  const handlePurchase = async (pkg: PurchasesPackage) => {
    setLoadingPackage(pkg.identifier);
    const success = await purchasePackage(pkg);
    setLoadingPackage(null);
    if (!success) {
      show({
        title: 'Purchase Failed',
        message: 'Something went wrong. Please try again or restore your purchases.',
      });
    }
  };

  const handleRestore = async () => {
    setRestoreLoading(true);
    const restored = await restorePurchases();
    setRestoreLoading(false);

    if (restored) {
      show({
        title: 'Restored!',
        message: 'Your premium subscription has been restored.',
        onClose: () => router.back(),
      });
    } else {
      show({
        title: 'No Purchases Found',
        message: 'No active subscriptions found for this account.',
      });
    }
  };

  return (
    <SafeAreaView style={styles.container} testID="paywall-screen">
      <Pressable style={styles.closeBtn} onPress={() => router.back()} testID="paywall-close">
        <Text style={styles.closeText}>✕</Text>
      </Pressable>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.badge}>PREMIUM</Text>
          <Text style={styles.title}>Play Without Limits</Text>
          <Text style={styles.subtitle}>
            Unlock the full Guess Who experience with a premium subscription.
          </Text>
        </View>

        <View style={styles.features}>
          {FEATURES.map((f) => (
            <View key={f.label} style={styles.featureRow}>
              <Text style={styles.featureIcon}>{f.icon}</Text>
              <Text style={styles.featureLabel}>{f.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.packages}>
          {offerings === null ? (
            <ActivityIndicator color={colors.accent} />
          ) : offerings.length === 0 ? (
            <Text style={styles.noPackages}>
              Subscription options are not available right now.
            </Text>
          ) : (
            offerings.map((pkg) => (
              <Pressable
                key={pkg.identifier}
                style={styles.packageCard}
                onPress={() => handlePurchase(pkg)}
                testID={`package-${pkg.identifier}`}
              >
                <View style={styles.packageInfo}>
                  <Text style={styles.packageTitle}>
                    {pkg.packageType === 'ANNUAL' ? 'Annual' : 'Monthly'}
                  </Text>
                  <Text style={styles.packagePrice}>
                    {pkg.product.priceString}
                    {pkg.packageType === 'ANNUAL' ? '/year' : '/month'}
                  </Text>
                </View>
                {loadingPackage === pkg.identifier ? (
                  <ActivityIndicator color={colors.accent} />
                ) : (
                  <View style={styles.packageBtn}>
                    <Text style={styles.packageBtnText}>Subscribe</Text>
                  </View>
                )}
              </Pressable>
            ))
          )}
        </View>

        <Button
          label={restoreLoading ? 'Restoring...' : 'Restore Purchases'}
          variant="ghost"
          onPress={handleRestore}
          loading={restoreLoading}
          testID="restore-purchases-btn"
        />

        <Text style={styles.legal}>
          Subscriptions are billed via the App Store. Cancel anytime in your device settings.
          By subscribing, you agree to our Terms of Service.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  closeBtn: {
    position: 'absolute',
    top: 52,
    right: spacing.lg,
    zIndex: 10,
    padding: spacing.sm,
  },
  closeText: {
    fontSize: 18,
    color: colors.textSecondary,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.xxl,
    gap: spacing.xl,
  },
  header: {
    alignItems: 'center',
    gap: spacing.sm,
  },
  badge: {
    ...typography.caption,
    color: colors.accent,
    fontWeight: '700',
    letterSpacing: 2,
    borderWidth: 1,
    borderColor: colors.accent,
    paddingVertical: spacing.xs / 2,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
  },
  title: {
    ...typography.h1,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  features: {
    gap: spacing.md,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  featureIcon: {
    fontSize: 22,
  },
  featureLabel: {
    ...typography.body,
    color: colors.textPrimary,
    flex: 1,
  },
  packages: {
    gap: spacing.md,
  },
  packageCard: {
    backgroundColor: colors.surfaceRaised,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  packageInfo: {
    gap: 4,
  },
  packageTitle: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  packagePrice: {
    ...typography.body,
    color: colors.textSecondary,
  },
  packageBtn: {
    backgroundColor: colors.accent,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  packageBtnText: {
    ...typography.caption,
    color: colors.textPrimary,
    fontWeight: '700',
  },
  noPackages: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: 'center',
  },
  legal: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: 18,
  },
});
