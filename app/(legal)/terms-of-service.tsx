import React from 'react';
import { StyleSheet, Text, View, SafeAreaView, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing, typography } from '../../constants/theme';

const LAST_UPDATED = 'March 10, 2026';

const SECTIONS = [
  {
    title: '1. Acceptance of Terms',
    body: `By downloading, installing, or using the Guess Who App ("the App"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, do not use the App.`,
  },
  {
    title: '2. Description of Service',
    body: `Guess Who is a digital adaptation of a deduction game where two players take turns asking yes/no questions to identify the opponent's secret character. The App operates in both offline (pass-and-play) and online (real-time WebSocket) modes.`,
  },
  {
    title: '3. Subscriptions',
    body: `The App offers a premium subscription that unlocks additional features including online multiplayer, extended board access, and custom board creation.

Billing: Subscriptions are billed on a monthly or annual basis through your device's App Store (Apple App Store or Google Play Store). Prices are displayed at the time of purchase and may vary by region.

Auto-Renewal: Subscriptions automatically renew unless cancelled at least 24 hours before the end of the current billing period. Your account will be charged for renewal within 24 hours prior to the end of the current period.

Cancellation: You may cancel your subscription at any time through your device's App Store settings. Cancellation takes effect at the end of the current billing period — you retain access to premium features until then.

No Partial Refunds: We do not offer prorated refunds for unused subscription time beyond what is provided by Apple's or Google's standard refund policies.`,
  },
  {
    title: '4. Restoring Purchases',
    body: `If you reinstall the App or switch devices, you may restore your subscription using the "Restore Purchases" button in the App or on the paywall screen. Restoration requires the same Apple ID or Google account that was used to make the original purchase. We are not responsible for loss of access due to account changes.`,
  },
  {
    title: '5. User-Generated Content',
    body: `The App allows premium users to create custom game boards by uploading images and entering character names ("User Content").

Ownership: You retain ownership of any images you upload. By uploading content, you grant us a non-exclusive, worldwide, royalty-free license to store, display, and use your content solely for the purpose of operating the App and providing the game experience you created.

Prohibited Content: You may not upload content that is:
• Sexually explicit, pornographic, or obscene
• Violent, hateful, or discriminatory
• Defamatory or harassing toward any individual
• Protected by copyright or intellectual property rights you do not own
• Illegal in your jurisdiction or ours

We reserve the right to remove content that violates these terms and to suspend accounts of repeat violators.`,
  },
  {
    title: '6. Acceptable Use',
    body: `You agree to use the App only for lawful purposes and in a manner consistent with these Terms. You may not:

• Attempt to reverse engineer, decompile, or disassemble the App
• Use the App to transmit spam, malware, or harmful content
• Interfere with or disrupt the online game servers or other players
• Create multiple accounts to circumvent suspensions
• Exploit bugs or vulnerabilities for unfair gameplay advantage`,
  },
  {
    title: '7. Online Gameplay',
    body: `Online multiplayer requires an active internet connection. We do not guarantee continuous availability of our online servers and may perform maintenance, updates, or shutdowns with or without notice.

We are not liable for disruptions to gameplay caused by server unavailability, network issues, or circumstances beyond our control.`,
  },
  {
    title: '8. Intellectual Property',
    body: `All intellectual property in the App — including the source code, user interface, design, graphics, and audio (excluding user-uploaded content) — is owned by us or our licensors and is protected by applicable intellectual property laws.

"Guess Who" as a game concept is a well-known public domain entertainment concept; we claim no ownership over the underlying game concept, only our specific implementation.`,
  },
  {
    title: '9. Disclaimer of Warranties',
    body: `THE APP IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.

WE DO NOT WARRANT THAT THE APP WILL BE UNINTERRUPTED, ERROR-FREE, OR FREE OF VIRUSES OR OTHER HARMFUL COMPONENTS.`,
  },
  {
    title: '10. Limitation of Liability',
    body: `TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, WE SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING FROM YOUR USE OF OR INABILITY TO USE THE APP, EVEN IF WE HAVE BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.

OUR TOTAL LIABILITY TO YOU FOR ANY CLAIMS ARISING FROM THESE TERMS SHALL NOT EXCEED THE AMOUNT YOU PAID TO US IN THE 12 MONTHS PRECEDING THE CLAIM.`,
  },
  {
    title: '11. Governing Law',
    body: `These Terms are governed by and construed in accordance with the laws of the jurisdiction in which the developer is domiciled, without regard to its conflict of law provisions. Any disputes arising under these Terms shall be subject to the exclusive jurisdiction of the courts in that jurisdiction.`,
  },
  {
    title: '12. Changes to Terms',
    body: `We reserve the right to modify these Terms at any time. Changes will be effective upon posting the updated Terms in the App with a new "Last Updated" date. Continued use of the App after changes constitutes your acceptance of the updated Terms.`,
  },
  {
    title: '13. Contact Us',
    body: `For questions about these Terms of Service, please contact us at:

legal@guesswhoapp.com`,
  },
];

export default function TermsOfServiceScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} testID="terms-of-service-screen">
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} testID="back-btn">
          <Text style={styles.backBtn}>← Back</Text>
        </Pressable>
        <Text style={styles.title}>Terms of Service</Text>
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
