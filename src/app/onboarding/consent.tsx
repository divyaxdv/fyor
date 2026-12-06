import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useAuth } from '@/context/AuthContext';
import { useOnboarding } from '@/context/OnboardingContext';
import { colors, radii, spacing } from '@/constants/theme';

export default function ConsentScreen() {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const { emailConsent, setEmailConsent } = useOnboarding();

  return (
    <View style={[styles.root, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 20 }]}>
      <Text style={styles.kicker}>Before you swipe</Text>
      <Text style={styles.title}>Emails unlock on a mutual like.</Text>
      <Text style={styles.sub}>
        There’s no in-app chat yet. If you both like each other, your verified emails become visible
        so you can connect on your own.
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>What gets shared</Text>
        <Text style={styles.cardBody}>• Your email ({user?.email ?? 'verified account email'})</Text>
        <Text style={styles.cardBody}>• Only after a mutual like — never one-sided</Text>
        <Text style={styles.cardBody}>• You can report / unmatch later</Text>
      </View>

      <Pressable
        onPress={() => setEmailConsent(!emailConsent)}
        style={[styles.checkboxRow, emailConsent && styles.checkboxRowOn]}
      >
        <View style={[styles.box, emailConsent && styles.boxOn]}>
          {emailConsent ? <Text style={styles.check}>✓</Text> : null}
        </View>
        <Text style={styles.checkboxLabel}>
          I understand my email may be shown to people I mutually match with.
        </Text>
      </Pressable>

      <View style={styles.spacer} />

      <PrimaryButton
        label="Start swiping"
        disabled={!emailConsent}
        onPress={() => router.replace('/(tabs)/discover')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.paper,
    paddingHorizontal: spacing.lg,
  },
  kicker: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 13,
    color: colors.sky,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  title: {
    fontFamily: 'Syne_800ExtraBold',
    fontSize: 32,
    color: colors.ink,
    letterSpacing: -0.8,
    lineHeight: 38,
  },
  sub: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 16,
    color: colors.mute,
    marginTop: 10,
    marginBottom: spacing.xl,
    lineHeight: 24,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    borderWidth: 1.5,
    borderColor: colors.line,
    padding: spacing.lg,
    gap: 8,
    marginBottom: spacing.lg,
  },
  cardTitle: {
    fontFamily: 'Syne_700Bold',
    fontSize: 18,
    color: colors.ink,
    marginBottom: 4,
  },
  cardBody: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 15,
    color: colors.mute,
    lineHeight: 22,
  },
  checkboxRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
    borderRadius: radii.md,
    borderWidth: 1.5,
    borderColor: colors.line,
    backgroundColor: colors.white,
    padding: spacing.md,
  },
  checkboxRowOn: {
    borderColor: colors.ink,
  },
  box: {
    width: 24,
    height: 24,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: colors.line,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  boxOn: {
    backgroundColor: colors.citrus,
    borderColor: colors.ink,
  },
  check: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 14,
    color: colors.ink,
  },
  checkboxLabel: {
    flex: 1,
    fontFamily: 'DMSans_500Medium',
    fontSize: 15,
    color: colors.ink,
    lineHeight: 22,
  },
  spacer: {
    flex: 1,
  },
});
