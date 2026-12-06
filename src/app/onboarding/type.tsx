import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useOnboarding } from '@/context/OnboardingContext';
import type { SeekerType } from '@/constants/questions';
import { colors, radii, spacing } from '@/constants/theme';

const options: { type: SeekerType; title: string; body: string }[] = [
  {
    type: 'has_place',
    title: 'I have a place',
    body: 'Looking for someone to move in and share the home.',
  },
  {
    type: 'looking',
    title: 'I’m looking to move in',
    body: 'Need a room or flatshare that matches my budget and vibe.',
  },
];

export default function TypeScreen() {
  const insets = useSafeAreaInsets();
  const { seekerType, setSeekerType } = useOnboarding();

  return (
    <View style={[styles.root, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 20 }]}>
      <Text style={styles.kicker}>Step 1</Text>
      <Text style={styles.title}>What are you here for?</Text>
      <Text style={styles.sub}>This changes your logistics questions and who you see.</Text>

      <View style={styles.options}>
        {options.map((option) => {
          const selected = seekerType === option.type;
          return (
            <Pressable
              key={option.type}
              onPress={() => setSeekerType(option.type)}
              style={[styles.card, selected && styles.cardSelected]}
            >
              <Text style={[styles.cardTitle, selected && styles.cardTitleSelected]}>
                {option.title}
              </Text>
              <Text style={[styles.cardBody, selected && styles.cardBodySelected]}>
                {option.body}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <PrimaryButton
        label="Continue"
        disabled={!seekerType}
        onPress={() => router.push('/onboarding/personality')}
      />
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
  options: {
    flex: 1,
    gap: spacing.md,
  },
  card: {
    borderRadius: radii.lg,
    borderWidth: 1.5,
    borderColor: colors.line,
    backgroundColor: colors.white,
    padding: spacing.lg,
    gap: 8,
  },
  cardSelected: {
    backgroundColor: colors.ink,
    borderColor: colors.ink,
  },
  cardTitle: {
    fontFamily: 'Syne_700Bold',
    fontSize: 22,
    color: colors.ink,
  },
  cardTitleSelected: {
    color: colors.white,
  },
  cardBody: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 15,
    color: colors.mute,
    lineHeight: 22,
  },
  cardBodySelected: {
    color: 'rgba(255,255,255,0.78)',
  },
});
