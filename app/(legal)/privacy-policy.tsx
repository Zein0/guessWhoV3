import React from 'react';
import { StyleSheet, Text, View, SafeAreaView, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing, typography } from '../../constants/theme';

const LAST_UPDATED = 'March 10, 2026';

const SECTIONS = [
  {
    title: '1. Introduction',
    body: `Welcome to Guess Who ("the App"). This Privacy Policy explains how we collect, use, and protect your information when you use our mobile application. By using the App, you agree to the practices described in this policy.`,
  },
  {
    title: '2. Information We Collect',
    body: `Player Name: You provide a display name locally. This name is only stored on your device and shared with your opponent during online play sessions.

Custom Board Images: When you create a custom board, the character images you select from your photo library are uploaded to Cloudflare R2 for storage and gameplay use.

Device Push Token: If you grant notification permission, your device's push token is sent to our backend server to deliver in-game and campaign notifications.

Anonymous RevenueCat ID: RevenueCat assigns an anonymous identifier to your device to manage subscription status. No personal information is tied to this ID.

Game History: Turn counts, questions asked, and game outcomes are stored locally on your device only.`,
  },
  {
    title: '3. How We Use Your Information',
    body: `We use your information solely to operate and improve the App:

• Player name: displayed to opponents during online matches
• Custom board images: displayed during gameplay on the board you created
• Push token: to send turn notifications and optional game announcements
• Anonymous ID: to validate and restore your subscription status
• Game history: to display your statistics in the App

We do not sell, rent, or share your information with third parties for marketing purposes.`,
  },
  {
    title: '4. No Account or Login Required',
    body: `The App does not require you to create an account or log in. All identity within the App is anonymous. Your subscription is tied to your RevenueCat anonymous ID, which persists through reinstallation via RevenueCat's anonymous ID system.`,
  },
  {
    title: '5. User-Uploaded Images',
    body: `Character images you upload for custom boards are stored on Cloudflare R2 (cloud object storage). These images are:

• Stored securely and accessible only via unique URLs
• Used solely for displaying your custom board during gameplay
• Never shared with third parties or used for advertising

To request deletion of your uploaded images, please contact us at the email address below. Uninstalling the App removes locally stored data; server-side images require a manual deletion request.`,
  },
  {
    title: '6. Third-Party Services',
    body: `The App integrates the following third-party services:

RevenueCat: Manages subscription and purchase validation. See RevenueCat's Privacy Policy for details.

Firebase Cloud Messaging (Google): Used to deliver push notifications. See Google's Privacy Policy for details.

Cloudflare R2: Stores user-uploaded character images. See Cloudflare's Privacy Policy for details.

We are not responsible for the privacy practices of these third parties.`,
  },
  {
    title: '7. Data Retention',
    body: `Local data (player name, game history) is retained on your device until you uninstall the App. Server-side data (uploaded images, push tokens) is retained until you request deletion. We may remove inactive game session data from our servers after 30 days.`,
  },
  {
    title: '8. Children\'s Privacy',
    body: `The App is not directed at children under the age of 13. We do not knowingly collect personal information from children under 13. If you believe a child under 13 has provided personal information through the App, please contact us and we will promptly delete it.`,
  },
  {
    title: '9. Security',
    body: `We take reasonable technical and organizational measures to protect your information. However, no method of internet transmission or electronic storage is 100% secure. We cannot guarantee absolute security of your data.`,
  },
  {
    title: '10. Your Rights',
    body: `Depending on your jurisdiction, you may have rights to access, correct, or delete personal data we hold about you. To exercise these rights, contact us at the email below. We will respond within 30 days.`,
  },
  {
    title: '11. Changes to This Policy',
    body: `We may update this Privacy Policy periodically. We will notify you of significant changes by updating the "Last Updated" date at the top of this policy. Continued use of the App after changes constitute acceptance of the updated policy.`,
  },
  {
    title: '12. Contact Us',
    body: `If you have questions, concerns, or data deletion requests regarding this Privacy Policy, please contact us at:

privacy@guesswhoapp.com`,
  },
];

export default function PrivacyPolicyScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} testID="privacy-policy-screen">
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} testID="back-btn">
          <Text style={styles.backBtn}>← Back</Text>
        </Pressable>
        <Text style={styles.title}>Privacy Policy</Text>
        <Text style={styles.lastUpdated}>Last updated: {LAST_UPDATED}</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {SECTIONS.map((section) => (
          <View key={section.title} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <Text style={styles.sectionBody}>{section.body}</Text>
          </View>
        ))}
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
  lastUpdated: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    gap: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  section: {
    gap: spacing.sm,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  sectionBody: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 24,
  },
});
