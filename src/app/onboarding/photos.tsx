import { Alert, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PrimaryButton } from '@/components/PrimaryButton';
import { MAX_PHOTOS, useOnboarding } from '@/context/OnboardingContext';
import { colors, radii, spacing } from '@/constants/theme';

export default function PhotosScreen() {
  const insets = useSafeAreaInsets();
  const { photos, addPhoto, removePhoto } = useOnboarding();

  const pickImage = async () => {
    if (photos.length >= MAX_PHOTOS) return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [3, 4],
      quality: 0.85,
    });

    if (!result.canceled && result.assets[0]?.uri) {
      addPhoto(result.assets[0].uri);
    }
  };

  const onRemove = (uri: string) => {
    Alert.alert('Remove photo?', undefined, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => removePhoto(uri) },
    ]);
  };

  const slots = Array.from({ length: MAX_PHOTOS }, (_, index) => photos[index] ?? null);

  return (
    <View style={[styles.root, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 20 }]}>
      <Text style={styles.kicker}>Photos</Text>
      <Text style={styles.title}>Show your face + space vibe.</Text>
      <Text style={styles.sub}>
        Add up to {MAX_PHOTOS}. First photo is your swipe card cover.
      </Text>

      <View style={styles.grid}>
        {slots.map((uri, index) => (
          <Pressable
            key={uri ?? `empty-${index}`}
            onPress={() => (uri ? onRemove(uri) : void pickImage())}
            style={[styles.slot, index === 0 && styles.coverSlot]}
          >
            {uri ? (
              <>
                <Image source={{ uri }} style={styles.image} />
                {index === 0 ? (
                  <View style={styles.coverBadge}>
                    <Text style={styles.coverBadgeText}>Cover</Text>
                  </View>
                ) : null}
              </>
            ) : (
              <Text style={styles.plus}>+</Text>
            )}
          </Pressable>
        ))}
      </View>

      <PrimaryButton
        label="Continue"
        disabled={photos.length === 0}
        onPress={() => router.push('/onboarding/consent')}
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
    fontSize: 32,
    color: colors.ink,
    letterSpacing: -0.8,
    lineHeight: 38,
  },
  sub: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 16,
    color: colors.mute,
    marginTop: 8,
    marginBottom: spacing.xl,
    lineHeight: 24,
  },
  grid: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    alignContent: 'flex-start',
  },
  slot: {
    width: '47%',
    aspectRatio: 3 / 4,
    borderRadius: radii.md,
    borderWidth: 1.5,
    borderColor: colors.line,
    borderStyle: 'dashed',
    backgroundColor: colors.white,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  coverSlot: {
    borderStyle: 'solid',
    borderColor: colors.ink,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  plus: {
    fontFamily: 'Syne_800ExtraBold',
    fontSize: 36,
    color: colors.mute,
  },
  coverBadge: {
    position: 'absolute',
    left: 10,
    bottom: 10,
    backgroundColor: colors.citrus,
    borderRadius: radii.pill,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  coverBadgeText: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 11,
    color: colors.ink,
    letterSpacing: 0.4,
  },
});
