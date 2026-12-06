import { StyleSheet, Text, View } from 'react-native';
import { Link, router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AuthForm } from '@/components/AuthForm';
import { useAuth } from '@/context/AuthContext';
import { colors, spacing } from '@/constants/theme';

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const { signIn } = useAuth();

  return (
    <View style={[styles.root, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 20 }]}>
      <Text style={styles.kicker}>Welcome back</Text>
      <Text style={styles.title}>Log in to fyor</Text>
      <Text style={styles.sub}>Use the verified email you’ll share on mutual matches.</Text>

      <AuthForm
        mode="login"
        submitLabel="Log in"
        onSubmit={async (email, password) => {
          const result = await signIn(email, password);
          if (result.error) return result.error;

          if (!result.verified) {
            router.replace({ pathname: '/auth/verify', params: { email } });
            return;
          }

          router.replace('/onboarding/type');
        }}
      />

      <Text style={styles.footer}>
        New here?{' '}
        <Link href="/auth/signup" style={styles.link}>
          Create an account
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
