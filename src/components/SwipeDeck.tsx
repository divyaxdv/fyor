import { useCallback, useEffect, useState } from 'react';
import { Dimensions, Pressable, StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  Extrapolation,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { ProfileCard } from '@/components/ProfileCard';
import type { MockProfile } from '@/data/mockProfiles';
import { colors, radii, spacing } from '@/constants/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.28;

type Props = {
  profiles: MockProfile[];
  onMatch: (profile: MockProfile) => void;
};

export function SwipeDeck({ profiles, onMatch }: Props) {
  const [queue, setQueue] = useState(profiles);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  useEffect(() => {
    setQueue(profiles);
    translateX.value = 0;
    translateY.value = 0;
  }, [profiles, translateX, translateY]);

  const current = queue[0];
  const next = queue[1];

  const advance = useCallback(
    (liked: boolean) => {
      const profile = queue[0];
      if (!profile) return;

      if (liked) {
        void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        onMatch(profile);
      } else {
        void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }

      translateX.value = 0;
      translateY.value = 0;
      setQueue((prev) => prev.slice(1));
    },
    [onMatch, queue, translateX, translateY],
  );

  const fling = useCallback(
    (liked: boolean) => {
      const target = liked ? SCREEN_WIDTH * 1.2 : -SCREEN_WIDTH * 1.2;
      translateX.value = withTiming(target, { duration: 220 }, () => {
        runOnJS(advance)(liked);
      });
    },
    [advance, translateX],
  );

  const pan = Gesture.Pan()
    .onUpdate((event) => {
      translateX.value = event.translationX;
      translateY.value = event.translationY * 0.12;
    })
    .onEnd((event) => {
      if (event.translationX > SWIPE_THRESHOLD) {
        translateX.value = withTiming(SCREEN_WIDTH * 1.2, { duration: 220 }, () => {
          runOnJS(advance)(true);
        });
      } else if (event.translationX < -SWIPE_THRESHOLD) {
        translateX.value = withTiming(-SCREEN_WIDTH * 1.2, { duration: 220 }, () => {
          runOnJS(advance)(false);
        });
      } else {
        translateX.value = withSpring(0, { damping: 18 });
        translateY.value = withSpring(0, { damping: 18 });
      }
    });

  const cardStyle = useAnimatedStyle(() => {
    const rotate = interpolate(
      translateX.value,
      [-SCREEN_WIDTH, 0, SCREEN_WIDTH],
      [-12, 0, 12],
      Extrapolation.CLAMP,
    );

    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { rotate: `${rotate}deg` },
      ],
    };
  });

  const likeStyle = useAnimatedStyle(() => ({
    opacity: interpolate(translateX.value, [20, SWIPE_THRESHOLD], [0, 1], Extrapolation.CLAMP),
  }));

  const nopeStyle = useAnimatedStyle(() => ({
    opacity: interpolate(translateX.value, [-20, -SWIPE_THRESHOLD], [0, 1], Extrapolation.CLAMP),
  }));

  if (!current) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyTitle}>You’re caught up</Text>
        <Text style={styles.emptyBody}>
          New roommate profiles will land here. Tweak your city and areas to see more.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <View style={styles.deck}>
        {next ? (
          <View style={[styles.cardWrap, styles.nextCard]}>
            <ProfileCard profile={next} />
          </View>
        ) : null}

        <GestureDetector gesture={pan}>
          <Animated.View style={[styles.cardWrap, cardStyle]}>
            <ProfileCard profile={current} />
            <Animated.View style={[styles.stamp, styles.likeStamp, likeStyle]}>
              <Text style={styles.likeText}>LIKE</Text>
            </Animated.View>
            <Animated.View style={[styles.stamp, styles.nopeStamp, nopeStyle]}>
              <Text style={styles.nopeText}>PASS</Text>
            </Animated.View>
          </Animated.View>
        </GestureDetector>
      </View>

      <View style={styles.actions}>
        <Pressable
          onPress={() => fling(false)}
          style={({ pressed }) => [styles.actionBtn, styles.passBtn, pressed && styles.pressed]}
        >
          <Text style={styles.passLabel}>Pass</Text>
        </Pressable>
        <Pressable
          onPress={() => fling(true)}
          style={({ pressed }) => [styles.actionBtn, styles.likeBtn, pressed && styles.pressed]}
        >
          <Text style={styles.likeLabel}>Like</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  deck: {
    flex: 1,
    marginHorizontal: spacing.md,
  },
  cardWrap: {
    ...StyleSheet.absoluteFill,
  },
  nextCard: {
    transform: [{ scale: 0.96 }],
    opacity: 0.92,
  },
  stamp: {
    position: 'absolute',
    top: 36,
    borderWidth: 3,
    borderRadius: radii.sm,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  likeStamp: {
    left: 24,
    borderColor: colors.citrus,
    transform: [{ rotate: '-12deg' }],
  },
  nopeStamp: {
    right: 24,
    borderColor: colors.coral,
    transform: [{ rotate: '12deg' }],
  },
  likeText: {
    fontFamily: 'Syne_800ExtraBold',
    fontSize: 28,
    color: colors.citrus,
  },
  nopeText: {
    fontFamily: 'Syne_800ExtraBold',
    fontSize: 28,
    color: colors.coral,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
  },
  actionBtn: {
    minWidth: 120,
    minHeight: 56,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  passBtn: {
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.coral,
  },
  likeBtn: {
    backgroundColor: colors.citrus,
  },
  passLabel: {
    fontFamily: 'Syne_700Bold',
    fontSize: 16,
    color: colors.coral,
  },
  likeLabel: {
    fontFamily: 'Syne_700Bold',
    fontSize: 16,
    color: colors.ink,
  },
  pressed: {
    opacity: 0.88,
    transform: [{ scale: 0.97 }],
  },
  empty: {
    flex: 1,
    marginHorizontal: spacing.lg,
    justifyContent: 'center',
    gap: spacing.sm,
  },
  emptyTitle: {
    fontFamily: 'Syne_800ExtraBold',
    fontSize: 32,
    color: colors.ink,
  },
  emptyBody: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 16,
    color: colors.mute,
    lineHeight: 24,
  },
});
