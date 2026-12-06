import { Image, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useAuth } from '@/context/AuthContext';
import { colors, radii, spacing } from '@/constants/theme';

export default function MatchScreen() {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const params = useLocalSearchParams<{
    name?: string;
    email?: string;
    photo?: string;
    city?: string;
  }>();

  const name = params.name ?? 'Someone';
  const email = params.email ?? 'email@example.com';
  const yourEmail = user?.email ?? 'your verified email';
  const photo = params.photo;
  const city = params.city ?? '';

  return (
    <LinearGradient
      colors={['#10131A', '#1A2438', '#1F3A2A']}
      style={styles.root}
    >
      <View style={[styles.content, { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 24 }]}>
        <Text style={styles.kicker}>It’s a match</Text>
        <Text style={styles.title}>You and {name} both liked each other.</Text>
        <Text style={styles.sub}>
          Emails are unlocked. Reach out on your own — no in-app chat (yet).
        </Text>

        {photo ? <Image source={{ uri: photo }} style={styles.photo} /> : null}

        <View style={styles.emailCard}>
          <Text style={styles.emailLabel}>Their email</Text>
          <Text style={styles.email}>{email}</Text>
          <Text style={styles.emailLabel}>Your email</Text>
          <Text style={styles.email}>{yourEmail}</Text>
          {city ? <Text style={styles.city}>{city}</Text> : null}
          <Text style={styles.consent}>
            You both verified consent to share emails on mutual like.
          </Text>
        </View>

        <View style={styles.actions}>
          <PrimaryButton label="Keep swiping" onPress={() => router.back()} />
          <PrimaryButton
            label="View matches"
            variant="dark"
            onPress={() => router.replace('/(tabs)/matches')}
            style={{ marginTop: spacing.sm }}
          />
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  kicker: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 13,
    color: colors.citrus,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  title: {
    fontFamily: 'Syne_800ExtraBold',
    fontSize: 34,
    color: colors.white,
    letterSpacing: -0.8,
    lineHeight: 40,
  },
  sub: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 16,
    color: 'rgba(255,255,255,0.72)',
    lineHeight: 24,
  },
  photo: {
    width: 120,
    height: 120,
    borderRadius: radii.lg,
    marginTop: spacing.sm,
  },
  emailCard: {
    marginTop: 'auto',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
    padding: spacing.lg,
    gap: 8,
  },
  emailLabel: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 12,
    color: colors.citrus,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  email: {
    fontFamily: 'Syne_700Bold',
    fontSize: 22,
    color: colors.white,
  },
  city: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 14,
    color: 'rgba(255,255,255,0.65)',
  },
  consent: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 13,
    color: 'rgba(255,255,255,0.55)',
    lineHeight: 20,
    marginTop: 4,
  },
  actions: {
    gap: spacing.sm,
    marginTop: spacing.md,
  },
});
