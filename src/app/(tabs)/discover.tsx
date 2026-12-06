import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SwipeDeck } from '@/components/SwipeDeck';
import { mockProfiles } from '@/data/mockProfiles';
import { colors, spacing } from '@/constants/theme';

export default function DiscoverScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.root, { paddingTop: insets.top + 8 }]}>
      <View style={styles.header}>
        <Text style={styles.brand}>fyor</Text>
        <Text style={styles.hint}>Swipe right to like · left to pass</Text>
      </View>

      <SwipeDeck
        profiles={mockProfiles}
        onMatch={(profile) => {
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
    fontFamily: 'DMSans_400Regular',
    fontSize: 13,
    color: colors.mute,
  },
});
