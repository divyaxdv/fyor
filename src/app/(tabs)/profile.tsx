import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useAuth } from '@/context/AuthContext';
import { useMatches } from '@/context/MatchesContext';
import { useOnboarding } from '@/context/OnboardingContext';
import { colors, radii, spacing } from '@/constants/theme';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { user, isEmailVerified, signOut } = useAuth();
  const { reset: resetMatches } = useMatches();
  const { seekerType, personality, logistics, photos, emailConsent, reset } = useOnboarding();

  const name = typeof personality.name === 'string' ? personality.name : 'You';
  const work = typeof personality.work === 'string' ? personality.work : 'Add your work';
  const sunday =
    typeof personality.sunday === 'string'
      ? personality.sunday
      : 'Finish onboarding to set your Sunday quote.';
  const city = typeof logistics.city === 'string' ? logistics.city : 'City TBD';

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={{
        paddingTop: insets.top + 16,
        paddingBottom: insets.bottom + 28,
        paddingHorizontal: spacing.lg,
        gap: spacing.md,
      }}
    >
      <Text style={styles.brand}>fyor</Text>
      <Text style={styles.title}>{name}</Text>
      <Text style={styles.meta}>
        {work} ·{' '}
        {seekerType === 'has_place'
          ? 'Has a place'
          : seekerType === 'looking'
            ? 'Looking to move in'
            : 'Type unset'}
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Account email</Text>
        <Text style={styles.value}>{user?.email ?? 'Not signed in'}</Text>
        <Text style={styles.note}>
          {isEmailVerified ? 'Verified — ready to share on mutual match.' : 'Not verified yet.'}
        </Text>
      </View>

      {photos.length > 0 ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.photoRow}>
          {photos.map((uri, index) => (
            <View key={uri} style={styles.photoWrap}>
              <Image source={{ uri }} style={styles.photo} />
              {index === 0 ? (
                <View style={styles.coverBadge}>
                  <Text style={styles.coverBadgeText}>Cover</Text>
                </View>
              ) : null}
            </View>
          ))}
        </ScrollView>
      ) : (
        <View style={styles.card}>
          <Text style={styles.label}>Photos</Text>
          <Text style={styles.value}>None yet — finish onboarding to add some.</Text>
        </View>
      )}

      <View style={styles.card}>
        <Text style={styles.label}>Looking in</Text>
        <Text style={styles.value}>{city}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Sunday vibe</Text>
        <Text style={styles.quote}>“{sunday}”</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Email share</Text>
        <Text style={styles.value}>{emailConsent ? 'Consented' : 'Not consented yet'}</Text>
      </View>

      <PrimaryButton
        label="Sign out"
        variant="ghost"
        onPress={() => {
          void signOut().then(() => {
            reset();
            resetMatches();
            router.replace('/');
          });
        }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.paper,
  },
  brand: {
    fontFamily: 'Syne_800ExtraBold',
    fontSize: 24,
    color: colors.ink,
    letterSpacing: -1,
  },
  title: {
    fontFamily: 'Syne_800ExtraBold',
    fontSize: 36,
    color: colors.ink,
    letterSpacing: -1,
  },
  meta: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 15,
    color: colors.mute,
    marginTop: -4,
  },
  photoRow: {
    gap: 10,
    paddingVertical: 4,
  },
  photoWrap: {
    width: 120,
    height: 160,
    borderRadius: radii.md,
    overflow: 'hidden',
    backgroundColor: colors.inkSoft,
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  coverBadge: {
    position: 'absolute',
    left: 8,
    bottom: 8,
    backgroundColor: colors.citrus,
    borderRadius: radii.pill,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  coverBadgeText: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 10,
    color: colors.ink,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    borderWidth: 1.5,
    borderColor: colors.line,
    padding: spacing.lg,
    gap: 6,
  },
  label: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 12,
    color: colors.sky,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  value: {
    fontFamily: 'Syne_700Bold',
    fontSize: 22,
    color: colors.ink,
  },
  quote: {
    fontFamily: 'Syne_700Bold',
    fontSize: 20,
    color: colors.ink,
    lineHeight: 28,
  },
  note: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 13,
    color: colors.mute,
    lineHeight: 18,
  },
});
