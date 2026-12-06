import { useState } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { PrimaryButton } from '@/components/PrimaryButton';
import { colors, radii, spacing } from '@/constants/theme';

type Props = {
  mode: 'login' | 'signup';
  onSubmit: (email: string, password: string) => Promise<string | undefined>;
  submitLabel: string;
};

export function AuthForm({ mode, onSubmit, submitLabel }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async () => {
    const trimmed = email.trim().toLowerCase();
    if (!trimmed || !password) {
      setError('Email and password are required.');
      return;
    }
    if (mode === 'signup' && password.length < 8) {
      setError('Use at least 8 characters for your password.');
      return;
    }

    setBusy(true);
    setError(null);
    const message = await onSubmit(trimmed, password);
    if (message) setError(message);
    setBusy(false);
  };

  return (
    <View style={styles.form}>
      <Text style={styles.label}>Email</Text>
      <TextInput
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
        placeholder="you@email.com"
        placeholderTextColor={colors.mute}
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />

      <Text style={styles.label}>Password</Text>
      <TextInput
        autoCapitalize="none"
        autoComplete={mode === 'signup' ? 'new-password' : 'password'}
        secureTextEntry
        placeholder={mode === 'signup' ? 'At least 8 characters' : 'Your password'}
        placeholderTextColor={colors.mute}
        value={password}
        onChangeText={setPassword}
        style={styles.input}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      {busy ? (
        <View style={styles.busy}>
          <ActivityIndicator color={colors.ink} />
        </View>
      ) : (
        <PrimaryButton label={submitLabel} onPress={() => void handleSubmit()} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: spacing.sm,
  },
  label: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 12,
    color: colors.sky,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginTop: spacing.sm,
  },
  input: {
    minHeight: 56,
    borderRadius: radii.md,
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.line,
    paddingHorizontal: spacing.md,
    fontFamily: 'DMSans_500Medium',
    fontSize: 16,
    color: colors.ink,
  },
  error: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 14,
    color: colors.coral,
    marginTop: 4,
    marginBottom: 4,
  },
  busy: {
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
