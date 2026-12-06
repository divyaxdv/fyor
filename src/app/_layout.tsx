import { ActivityIndicator, View } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import {
  useFonts,
  Syne_700Bold,
  Syne_800ExtraBold,
} from '@expo-google-fonts/syne';
import {
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_700Bold,
} from '@expo-google-fonts/dm-sans';
import { AuthProvider } from '@/context/AuthContext';
import { MatchesProvider } from '@/context/MatchesContext';
import { OnboardingProvider } from '@/context/OnboardingContext';
import { colors } from '@/constants/theme';

export default function RootLayout() {
  const [loaded] = useFonts({
    Syne_700Bold,
    Syne_800ExtraBold,
    DMSans_400Regular,
    DMSans_500Medium,
    DMSans_700Bold,
  });

  if (!loaded) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.paper }}>
        <ActivityIndicator color={colors.ink} />
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AuthProvider>
        <OnboardingProvider>
          <MatchesProvider>
            <StatusBar style="dark" />
            <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.paper } }}>
              <Stack.Screen name="index" />
              <Stack.Screen name="auth/login" />
              <Stack.Screen name="auth/signup" />
              <Stack.Screen name="auth/verify" />
              <Stack.Screen name="onboarding/type" />
              <Stack.Screen name="onboarding/personality" />
              <Stack.Screen name="onboarding/logistics" />
              <Stack.Screen name="onboarding/photos" />
              <Stack.Screen name="onboarding/consent" />
              <Stack.Screen name="(tabs)" />
              <Stack.Screen
                name="match"
                options={{ presentation: 'modal', animation: 'fade' }}
              />
            </Stack>
          </MatchesProvider>
        </OnboardingProvider>
      </AuthProvider>
    </GestureHandlerRootView>
  );
}
