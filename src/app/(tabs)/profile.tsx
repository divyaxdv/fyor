import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useOnboarding } from '@/context/OnboardingContext';
import { colors, radii, spacing } from '@/constants/theme';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { seekerType, personality, logistics } = useOnboarding();

  const name = typeof personality.name === 'string' ? personality.name : 'You';
  const work = typeof personality.work === 'string' ? personality.work : 'Add your work';
  const sunday = typeof personality.sunday === 'string' ? personality.sunday : 'Finish onboarding to set your Sunday quote.';
  const city = typeof logistics.city === 'string' ? logistics.city : 'City TBD';

  return (
    <View style={[styles.root, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 20 }]}>
      <Text style={styles.brand}>fyor</Text>
      <Text style={styles.title}>{name}</Text>
      <Text style={styles.meta}>
        {work} · {seekerType === 'has_place' ? 'Has a place' : seekerType === 'looking' ? 'Looking to move in' : 'Type unset'}
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Looking in</Text>
        <Text style={styles.value}>{city}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Sunday vibe</Text>
        <Text style={styles.quote}>“{sunday}”</Text>
      </View>

      <Text style={styles.note}>
        Profile editing and photo upload land next. For now this mirrors what you answered in onboarding.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.paper,
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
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
    fontSize: 14,
    color: colors.mute,
    lineHeight: 22,
    marginTop: spacing.sm,
  },
});
