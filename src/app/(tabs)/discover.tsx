import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SwipeDeck } from '@/components/SwipeDeck';
import { useMatches } from '@/context/MatchesContext';
import { useOnboarding } from '@/context/OnboardingContext';
import { mockProfiles } from '@/data/mockProfiles';
import { recommendProfiles, recoSummary } from '@/lib/recommendations';
import { colors, spacing } from '@/constants/theme';

export default function DiscoverScreen() {
  const insets = useSafeAreaInsets();
  const { addMatch, blockedIds } = useMatches();
  const { seekerType, logistics } = useOnboarding();

  const feed = useMemo(
    () =>
      recommendProfiles(mockProfiles, {
        seekerType,
        logistics,
        blockedIds,
      }),
    [seekerType, logistics, blockedIds],
  );

  const summary = recoSummary({ seekerType, logistics });

  return (
    <View style={[styles.root, { paddingTop: insets.top + 8 }]}>
      <View style={styles.header}>
        <Text style={styles.brand}>fyor</Text>
        <Text style={styles.hint}>Showing {summary}</Text>
        <Text style={styles.hintSecondary}>
          {feed.length} profile{feed.length === 1 ? '' : 's'} · swipe right to like
        </Text>
      </View>

      <SwipeDeck
        profiles={feed}
        onMatch={(profile) => {
          addMatch(profile);
          router.push({
            pathname: '/match',
            params: {
              name: profile.name,
              email: profile.email,
              photo: profile.photo,
              city: profile.city,
            },
          });
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.paper,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
    gap: 2,
  },
  brand: {
    fontFamily: 'Syne_800ExtraBold',
    fontSize: 28,
    color: colors.ink,
    letterSpacing: -1,
  },
  hint: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 13,
    color: colors.ink,
  },
  hintSecondary: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 12,
    color: colors.mute,
  },
});
