import { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PrimaryButton } from '@/components/PrimaryButton';
import { QuestionStep } from '@/components/QuestionStep';
import { personalityQuestions } from '@/constants/questions';
import { useOnboarding } from '@/context/OnboardingContext';
import { colors, spacing } from '@/constants/theme';

export default function PersonalityScreen() {
  const insets = useSafeAreaInsets();
  const { personality, setPersonalityAnswer } = useOnboarding();
  const [index, setIndex] = useState(0);

  const question = personalityQuestions[index];
  const value = personality[question.id] ?? (question.kind === 'multi' ? [] : '');
  const progress = `${index + 1}/${personalityQuestions.length}`;

  const canContinue = useMemo(() => {
    if (Array.isArray(value)) return value.length > 0;
    return String(value).trim().length > 0;
  }, [value]);

  const onNext = () => {
    if (index < personalityQuestions.length - 1) {
      setIndex((current) => current + 1);
      return;
    }
    router.push('/onboarding/logistics');
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 20 }]}>
      <Text style={styles.kicker}>Personality · {progress}</Text>
      <View style={styles.progressTrack}>
        <View
          style={[
            styles.progressFill,
            { width: `${((index + 1) / personalityQuestions.length) * 100}%` },
          ]}
        />
      </View>

      <View style={styles.body}>
        <QuestionStep
          question={question}
          value={value}
          onChange={(next) => setPersonalityAnswer(question.id, next)}
        />
      </View>

      <PrimaryButton label={index === personalityQuestions.length - 1 ? 'Next: logistics' : 'Continue'} disabled={!canContinue} onPress={onNext} />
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
    marginBottom: 12,
  },
  progressTrack: {
    height: 6,
    borderRadius: 999,
    backgroundColor: colors.line,
    overflow: 'hidden',
    marginBottom: spacing.xl,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.citrusDeep,
  },
  body: {
    flex: 1,
  },
});
