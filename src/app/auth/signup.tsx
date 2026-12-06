import { StyleSheet, Text, View } from 'react-native';
import { Link, router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AuthForm } from '@/components/AuthForm';
import { useAuth } from '@/context/AuthContext';
import { colors, spacing } from '@/constants/theme';

export default function SignupScreen() {
  const insets = useSafeAreaInsets();
  const { signUp } = useAuth();

  return (
    <View style={[styles.root, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 20 }]}>
      <Text style={styles.kicker}>Create account</Text>
      <Text style={styles.title}>Join with a real email</Text>
      <Text style={styles.sub}>
        We verify emails so matches can trust the contact that unlocks after a mutual like.
      </Text>

      <AuthForm
        mode="signup"
        submitLabel="Create account"
        onSubmit={async (email, password) => {
          const result = await signUp(email, password);
          if (result.error) return result.error;

          if (result.needsVerification) {
            router.replace({ pathname: '/auth/verify', params: { email } });
            return;
          }

          router.replace('/onboarding/type');
        }}
      />

      <Text style={styles.footer}>
        Already have an account?{' '}
        <Link href="/auth/login" style={styles.link}>
          Log in
        </Link>
      </Text>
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
  footer: {
    marginTop: spacing.lg,
    fontFamily: 'DMSans_400Regular',
    fontSize: 15,
    color: colors.mute,
  },
  link: {
    fontFamily: 'DMSans_700Bold',
    color: colors.ink,
  },
});
