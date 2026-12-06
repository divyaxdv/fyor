import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useAuth } from '@/context/AuthContext';
import { colors, spacing } from '@/constants/theme';

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();
  const { loading, session, isEmailVerified, configured } = useAuth();

  useEffect(() => {
    if (loading) return;
    if (session && isEmailVerified) {
      router.replace('/onboarding/type');
    } else if (session && !isEmailVerified) {
      router.replace({
        pathname: '/auth/verify',
        params: { email: session.user.email ?? '' },
      });
    }
  }, [loading, session, isEmailVerified]);

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={colors.ink} />
      </View>
    );
  }

  return (
    <LinearGradient
      colors={['#F4F7FA', '#E8EEF6', '#DDE9D4']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.root}
    >
      <View style={[styles.content, { paddingTop: insets.top + 28, paddingBottom: insets.bottom + 24 }]}>
        <Text style={styles.brand}>fyor</Text>
        <View style={styles.heroCopy}>
          <Text style={styles.headline}>Find the roommate who actually fits.</Text>
          <Text style={styles.sub}>
            Swipe profiles. Match on lifestyle + logistics. Emails unlock when it’s mutual.
          </Text>
          {!configured ? (
            <Text style={styles.warn}>
              Supabase keys missing — add EXPO_PUBLIC_SUPABASE_URL and
              EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY to `.env.local`, then restart Expo.
            </Text>
          ) : null}
        </View>

        <View style={styles.actions}>
          <PrimaryButton
            label="Create account"
            disabled={!configured}
            onPress={() => router.push('/auth/signup')}
          />
          <PrimaryButton
            label="Log in"
            variant="ghost"
            disabled={!configured}
            onPress={() => router.push('/auth/login')}
          />
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.paper,
  },
  root: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    justifyContent: 'space-between',
  },
  brand: {
    fontFamily: 'Syne_800ExtraBold',
    fontSize: 56,
    color: colors.ink,
    letterSpacing: -2,
  },
  heroCopy: {
    gap: spacing.md,
    maxWidth: 360,
  },
  headline: {
    fontFamily: 'Syne_800ExtraBold',
    fontSize: 40,
    lineHeight: 44,
    color: colors.ink,
    letterSpacing: -1,
  },
  sub: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 17,
    lineHeight: 26,
    color: colors.mute,
  },
  warn: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 14,
    lineHeight: 20,
    color: colors.coral,
  },
  actions: {
    gap: spacing.sm,
  },
});
