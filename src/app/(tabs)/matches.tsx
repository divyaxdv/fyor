import { useState } from 'react';
import {
  Alert,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  reportReasons,
  useMatches,
  type MatchRecord,
  type ReportReason,
} from '@/context/MatchesContext';
import { colors, radii, spacing } from '@/constants/theme';

export default function MatchesScreen() {
  const insets = useSafeAreaInsets();
  const { matches, unmatch, report } = useMatches();
  const [reporting, setReporting] = useState<MatchRecord | null>(null);

  const confirmUnmatch = (item: MatchRecord) => {
    Alert.alert(
      `Unmatch ${item.profile.name}?`,
      'You’ll stop seeing each other’s emails in fyor. They may still have your email if they already copied it.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Unmatch',
          style: 'destructive',
          onPress: () => {
            void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            unmatch(item.profile.id);
          },
        },
      ],
    );
  };

  const submitReport = (reason: ReportReason) => {
    if (!reporting) return;
    report(reporting.profile.id, reason);
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setReporting(null);
    Alert.alert('Reported', 'Thanks — we hid this profile and logged the report.');
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top + 12 }]}>
      <View style={styles.header}>
        <Text style={styles.brand}>fyor</Text>
        <Text style={styles.title}>Matches</Text>
        <Text style={styles.sub}>
          Mutual likes land here. Emails are visible so you can connect outside the app.
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: spacing.lg,
          paddingBottom: insets.bottom + 28,
          gap: spacing.md,
        }}
      >
        {matches.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>No matches yet</Text>
            <Text style={styles.emptyBody}>
              Keep swiping on Discover. When it’s mutual, their email shows up here.
            </Text>
          </View>
        ) : (
          matches.map((item) => (
            <View key={item.id} style={styles.card}>
              <Image source={{ uri: item.profile.photo }} style={styles.photo} />
              <View style={styles.body}>
                <Text style={styles.name}>
                  {item.profile.name}, {item.profile.age}
                </Text>
                <Text style={styles.meta}>
                  {item.profile.city} · {item.profile.area}
                </Text>
                <Text style={styles.email}>{item.profile.email}</Text>
                <Text style={styles.quote}>“{item.profile.sunday}”</Text>

                <View style={styles.actions}>
                  <Pressable
                    onPress={() => confirmUnmatch(item)}
                    style={({ pressed }) => [styles.actionBtn, styles.ghostBtn, pressed && styles.pressed]}
                  >
                    <Text style={styles.ghostLabel}>Unmatch</Text>
                  </Pressable>
                  <Pressable
                    onPress={() => setReporting(item)}
                    style={({ pressed }) => [styles.actionBtn, styles.reportBtn, pressed && styles.pressed]}
                  >
                    <Text style={styles.reportLabel}>Report</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          ))
        )}
      </ScrollView>

      <Modal visible={Boolean(reporting)} transparent animationType="fade" onRequestClose={() => setReporting(null)}>
        <Pressable style={styles.modalBackdrop} onPress={() => setReporting(null)}>
          <Pressable style={styles.modalSheet} onPress={(event) => event.stopPropagation()}>
            <Text style={styles.modalTitle}>Report {reporting?.profile.name}?</Text>
            <Text style={styles.modalSub}>
              We’ll remove the match and block this profile from your feed.
            </Text>
            {reportReasons.map((reason) => (
              <Pressable
                key={reason.id}
                onPress={() => submitReport(reason.id)}
                style={({ pressed }) => [styles.reasonRow, pressed && styles.pressed]}
              >
                <Text style={styles.reasonLabel}>{reason.label}</Text>
              </Pressable>
            ))}
            <Pressable onPress={() => setReporting(null)} style={styles.cancelRow}>
              <Text style={styles.cancelLabel}>Cancel</Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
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
    paddingBottom: spacing.md,
    gap: 4,
  },
  brand: {
    fontFamily: 'Syne_800ExtraBold',
    fontSize: 24,
    color: colors.ink,
    letterSpacing: -1,
  },
  title: {
    fontFamily: 'Syne_800ExtraBold',
    fontSize: 34,
    color: colors.ink,
    letterSpacing: -0.8,
  },
  sub: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 15,
    color: colors.mute,
    lineHeight: 22,
  },
  empty: {
    marginTop: spacing.xl,
    gap: spacing.sm,
  },
  emptyTitle: {
    fontFamily: 'Syne_800ExtraBold',
    fontSize: 28,
    color: colors.ink,
  },
  emptyBody: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 16,
    color: colors.mute,
    lineHeight: 24,
  },
  card: {
    flexDirection: 'row',
    gap: spacing.md,
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    borderWidth: 1.5,
    borderColor: colors.line,
    padding: spacing.md,
  },
  photo: {
    width: 92,
    height: 118,
    borderRadius: radii.md,
    backgroundColor: colors.inkSoft,
  },
  body: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontFamily: 'Syne_700Bold',
    fontSize: 20,
    color: colors.ink,
  },
  meta: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 13,
    color: colors.mute,
  },
  email: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 14,
    color: colors.sky,
    marginTop: 2,
  },
  quote: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 13,
    color: colors.ink,
    lineHeight: 18,
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  actionBtn: {
    borderRadius: radii.pill,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  ghostBtn: {
    borderWidth: 1.5,
    borderColor: colors.line,
    backgroundColor: colors.white,
  },
  reportBtn: {
    backgroundColor: colors.ink,
  },
  ghostLabel: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 13,
    color: colors.ink,
  },
  reportLabel: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 13,
    color: colors.white,
  },
  pressed: {
    opacity: 0.85,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: colors.paper,
    borderTopLeftRadius: radii.lg,
    borderTopRightRadius: radii.lg,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxl,
    gap: 4,
  },
  modalTitle: {
    fontFamily: 'Syne_800ExtraBold',
    fontSize: 24,
    color: colors.ink,
  },
  modalSub: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 14,
    color: colors.mute,
    lineHeight: 20,
    marginBottom: spacing.md,
  },
  reasonRow: {
    borderRadius: radii.md,
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.line,
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
    marginBottom: 8,
  },
  reasonLabel: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 16,
    color: colors.ink,
  },
  cancelRow: {
    alignItems: 'center',
    paddingVertical: 14,
  },
  cancelLabel: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 15,
    color: colors.mute,
  },
});
