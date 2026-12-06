import { Image, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import type { MockProfile } from '@/data/mockProfiles';
import { colors, radii, spacing } from '@/constants/theme';

type Props = {
  profile: MockProfile;
};

export function ProfileCard({ profile }: Props) {
  const typeLabel = profile.type === 'has_place' ? 'Has a place' : 'Looking to move in';

  return (
    <View style={styles.card}>
      <Image source={{ uri: profile.photo }} style={styles.photo} />
      <LinearGradient
        colors={['transparent', 'rgba(16,19,26,0.25)', 'rgba(16,19,26,0.92)']}
        locations={[0.35, 0.6, 1]}
        style={styles.gradient}
      />
      <View style={styles.content}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{typeLabel}</Text>
        </View>
        <Text style={styles.name}>
          {profile.name}, {profile.age}
        </Text>
        <Text style={styles.work}>{profile.work}</Text>
        <Text style={styles.meta}>
          {profile.city} · {profile.area} · {profile.budgetLabel}
        </Text>
        <Text style={styles.quote}>“{profile.sunday}”</Text>
        <View style={styles.tags}>
          {profile.tags.map((tag) => (
            <View key={tag} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: radii.lg,
    overflow: 'hidden',
    backgroundColor: colors.inkSoft,
  },
  photo: {
    ...StyleSheet.absoluteFill,
    width: '100%',
    height: '100%',
  },
  gradient: {
    ...StyleSheet.absoluteFill,
  },
  content: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: spacing.lg,
    gap: 6,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.citrus,
    borderRadius: radii.pill,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: 8,
  },
  badgeText: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 12,
    color: colors.ink,
    letterSpacing: 0.3,
  },
  name: {
    fontFamily: 'Syne_800ExtraBold',
    fontSize: 34,
    color: colors.white,
    letterSpacing: -0.5,
  },
  work: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
  },
  meta: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 14,
    color: 'rgba(255,255,255,0.78)',
    marginTop: 2,
  },
  quote: {
    fontFamily: 'Syne_700Bold',
    fontSize: 18,
    color: colors.white,
    marginTop: 10,
    lineHeight: 24,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },
  tag: {
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  tagText: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 12,
    color: colors.white,
  },
});
