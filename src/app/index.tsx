import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PrimaryButton } from '@/components/PrimaryButton';
import { colors, spacing } from '@/constants/theme';

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();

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
        </View>

        <View style={styles.actions}>
          <PrimaryButton label="Get started" onPress={() => router.push('/onboarding/type')} />
          <PrimaryButton
            label="I already have a vibe — skip to discover"
            variant="ghost"
            onPress={() => router.replace('/(tabs)/discover')}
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
  actions: {
    gap: spacing.sm,
  },
});
