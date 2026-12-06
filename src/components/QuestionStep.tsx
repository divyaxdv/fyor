import { StyleSheet, Text, TextInput, View } from 'react-native';
import { Chip } from '@/components/Chip';
import type { Question } from '@/constants/questions';
import { colors, radii, spacing } from '@/constants/theme';

type Props = {
  question: Question;
  value: string | string[];
  onChange: (value: string | string[]) => void;
};

export function QuestionStep({ question, value, onChange }: Props) {
  const selected = Array.isArray(value) ? value : value ? [value] : [];

  const toggle = (id: string) => {
    if (question.kind === 'multi') {
      const next = selected.includes(id)
        ? selected.filter((item) => item !== id)
        : [...selected, id];
      onChange(next);
      return;
    }
    onChange(id);
  };

  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>{question.title}</Text>
      {question.subtitle ? <Text style={styles.subtitle}>{question.subtitle}</Text> : null}

      {question.kind === 'text' || question.kind === 'number' ? (
        <TextInput
          value={typeof value === 'string' ? value : ''}
          onChangeText={onChange}
          placeholder={question.placeholder}
          placeholderTextColor={colors.mute}
          keyboardType={question.kind === 'number' ? 'number-pad' : 'default'}
          style={styles.input}
        />
      ) : null}

      {question.kind === 'single' || question.kind === 'multi' ? (
        <View style={styles.chips}>
          {question.options.map((option) => (
            <Chip
              key={option.id}
              label={option.label}
              selected={selected.includes(option.id)}
              onPress={() => toggle(option.id)}
            />
          ))}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.md,
  },
  title: {
    fontFamily: 'Syne_800ExtraBold',
    fontSize: 32,
    color: colors.ink,
    letterSpacing: -0.6,
    lineHeight: 38,
  },
  subtitle: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 16,
    color: colors.mute,
    lineHeight: 24,
    marginTop: -4,
  },
  input: {
    marginTop: spacing.sm,
    minHeight: 64,
    borderRadius: radii.md,
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.line,
    paddingHorizontal: spacing.md,
    fontFamily: 'DMSans_500Medium',
    fontSize: 18,
    color: colors.ink,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: spacing.sm,
  },
});
