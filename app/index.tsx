import React, { useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  Pressable,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { colors, spacing, typography, radius } from '../constants/theme';
import { springConfig } from '../constants/animations';
import { Button } from '../components/ui/Button';
import { usePurchases } from '../hooks/usePurchases';

export default function HomeScreen() {
  const router = useRouter();
  const { isPremium, openPaywall } = usePurchases();

  const logoOpacity = useSharedValue(0);
  const logoScale = useSharedValue(0.8);
  const taglineOpacity = useSharedValue(0);
  const buttonsOpacity = useSharedValue(0);
  const buttonsTranslateY = useSharedValue(20);

  useEffect(() => {
    logoOpacity.value = withTiming(1, { duration: 600 });
    logoScale.value = withSpring(1, springConfig);

    taglineOpacity.value = withDelay(400, withTiming(1, { duration: 500 }));

    buttonsOpacity.value = withDelay(700, withTiming(1, { duration: 400 }));
    buttonsTranslateY.value = withDelay(700, withSpring(0, springConfig));
  }, [logoOpacity, logoScale, taglineOpacity, buttonsOpacity, buttonsTranslateY]);

  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));

  const taglineStyle = useAnimatedStyle(() => ({
    opacity: taglineOpacity.value,
  }));

  const buttonsStyle = useAnimatedStyle(() => ({
    opacity: buttonsOpacity.value,
    transform: [{ translateY: buttonsTranslateY.value }],
  }));

  const handlePlayOnline = () => {
    if (!isPremium) {
      openPaywall();
      return;
    }
    router.push('/(game)/board-select');
  };

  return (
    <SafeAreaView style={styles.container} testID="home-screen">
      <View style={styles.content}>
        <Animated.View style={[styles.logoSection, logoStyle]}>
          <Text style={styles.logo}>GUESS</Text>
          <Text style={styles.logoAccent}>WHO</Text>
          <View style={styles.logoDecoration} />
        </Animated.View>

        <Animated.Text style={[styles.tagline, taglineStyle]}>
          Can you figure out who they are?
        </Animated.Text>

        <Animated.View style={[styles.buttons, buttonsStyle]}>
          <Button
            label="Play Offline"
            variant="primary"
            onPress={() => router.push('/(offline)/setup')}
            testID="play-offline-btn"
          />

          <Pressable
            style={styles.onlineBtn}
            onPress={handlePlayOnline}
            testID="play-online-btn"
          >
            <View style={styles.onlineBtnInner}>
              <Text style={styles.onlineBtnText}>Play Online</Text>
              {!isPremium && (
                <View style={styles.premiumBadge}>
                  <Text style={styles.premiumBadgeText}>PREMIUM</Text>
                </View>
              )}
            </View>
          </Pressable>

          <View style={styles.secondaryBtns}>
            <Button
              label="My Boards"
              variant="secondary"
              onPress={() => router.push('/(game)/board-select')}
              testID="my-boards-btn"
              style={styles.halfBtn}
            />
            <Button
              label="Browse"
              variant="secondary"
              onPress={() => router.push('/(game)/board-select')}
              testID="browse-boards-btn"
              style={styles.halfBtn}
            />
          </View>
        </Animated.View>
      </View>

      <Pressable
        style={styles.settingsBtn}
        onPress={() => router.push('/(legal)/about')}
        testID="settings-btn"
      >
        <Text style={styles.settingsIcon}>⚙</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    gap: spacing.xl,
  },
  logoSection: {
    alignItems: 'center',
    gap: -spacing.sm,
  },
  logo: {
    fontSize: 56,
    fontWeight: '900',
    color: colors.textPrimary,
    letterSpacing: -2,
  },
  logoAccent: {
    fontSize: 72,
    fontWeight: '900',
    color: colors.accent,
    letterSpacing: -3,
    lineHeight: 64,
  },
  logoDecoration: {
    width: 48,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.accent,
    marginTop: spacing.md,
  },
  tagline: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  buttons: {
    width: '100%',
    gap: spacing.md,
  },
  onlineBtn: {
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.accent,
    backgroundColor: colors.accentSoft,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  onlineBtnInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  onlineBtnText: {
    ...typography.body,
    color: colors.accent,
    fontWeight: '600',
  },
  premiumBadge: {
    backgroundColor: colors.accent,
    borderRadius: radius.sm,
    paddingVertical: 2,
    paddingHorizontal: spacing.sm,
  },
  premiumBadgeText: {
    fontSize: 9,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: 0.5,
  },
  secondaryBtns: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  halfBtn: {
    flex: 1,
  },
  settingsBtn: {
    position: 'absolute',
    top: spacing.xl,
    right: spacing.lg,
    padding: spacing.sm,
  },
  settingsIcon: {
    fontSize: 22,
    color: colors.textSecondary,
  },
});
