import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useAuth } from '@/context/AuthContext';
import { colors, radii, spacing } from '@/constants/theme';

export default function VerifyScreen() {
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ email?: string }>();
  const email = typeof params.email === 'string' ? params.email : '';
  const { refreshSession, resendVerification, signOut } = useAuth();
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const onChecked = async () => {
    setBusy(true);
    setMessage(null);
    const { verified } = await refreshSession();
    setBusy(false);

    if (verified) {
      router.replace('/onboarding/type');
      return;
    }
    setMessage('Still waiting on verification. Open the email link, then try again.');
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 20 }]}>
      <Text style={styles.kicker}>Verify email</Text>
      <Text style={styles.title}>Check your inbox</Text>
      <Text style={styles.sub}>
        We sent a confirmation link{email ? ` to ${email}` : ''}. Confirm it, then come back here.
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardBody}>
          Verified email is required before discover — it’s what unlocks on a mutual match.
        </Text>
      </View>

      {message ? <Text style={styles.message}>{message}</Text> : null}

      <View style={styles.spacer} />

      <PrimaryButton
        label={busy ? 'Checking…' : 'I’ve verified — continue'}
        disabled={busy}
        onPress={() => void onChecked()}
      />
      <PrimaryButton
        label="Resend email"
        variant="ghost"
        onPress={() => {
          void (async () => {
            if (!email) {
              setMessage('Missing email — go back and sign up again.');
              return;
            }
            const result = await resendVerification(email);
            setMessage(result.error ?? 'Verification email resent.');
          })();
        }}
        style={{ marginTop: spacing.sm }}
      />
      <PrimaryButton
        label="Use a different email"
        variant="ghost"
        onPress={() => {
          void signOut().then(() => router.replace('/auth/signup'));
        }}
        style={{ marginTop: spacing.sm }}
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
    fontSize: 34,
    color: colors.ink,
    letterSpacing: -0.8,
  },
  sub: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 16,
    color: colors.mute,
    marginTop: 8,
    marginBottom: spacing.xl,
    lineHeight: 24,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    borderWidth: 1.5,
    borderColor: colors.line,
    padding: spacing.lg,
  },
  cardBody: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 15,
    color: colors.mute,
    lineHeight: 22,
  },
  message: {
    marginTop: spacing.md,
    fontFamily: 'DMSans_500Medium',
    fontSize: 14,
    color: colors.ink,
    lineHeight: 20,
  },
  spacer: {
    flex: 1,
  },
});
