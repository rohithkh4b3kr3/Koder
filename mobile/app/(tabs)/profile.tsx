import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { FadeInView } from '@/components/fade-in-view';
import { getLevelProgress } from '@/data/user-progress';
import { useUserProgress } from '@/hooks/use-user-progress';

export default function ProfileScreen() {
  const { data } = useUserProgress();
  const { level, levelXP } = getLevelProgress(data.totalXP);
  const [notifications, setNotifications] = useState(true);
  const [soundOn, setSoundOn] = useState(true);
  const [focusMode, setFocusMode] = useState(false);

  return (
    <ThemedView style={styles.container}>
      <FadeInView style={styles.header}>
        <ThemedText type="title">Profile</ThemedText>
        <ThemedText style={styles.subtitle}>Your progress and rewards.</ThemedText>
      </FadeInView>

      <FadeInView style={styles.heroCard} delay={80}>
        <View>
          <ThemedText type="defaultSemiBold">{data.username}</ThemedText>
          <ThemedText style={styles.cardText}>Level {level} • {levelXP} XP</ThemedText>
        </View>
        <View style={styles.levelBadge}>
          <ThemedText style={styles.levelBadgeText}>Level {level}</ThemedText>
        </View>
      </FadeInView>

      <FadeInView style={styles.statsRow} delay={140}>
        <View style={styles.statCard}>
          <ThemedText type="defaultSemiBold">{data.stars}</ThemedText>
          <ThemedText style={styles.cardText}>Stars</ThemedText>
        </View>
        <View style={styles.statCard}>
          <ThemedText type="defaultSemiBold">{data.badges}</ThemedText>
          <ThemedText style={styles.cardText}>Badges</ThemedText>
        </View>
        <View style={styles.statCard}>
          <ThemedText type="defaultSemiBold">{data.streakDays}</ThemedText>
          <ThemedText style={styles.cardText}>Streak</ThemedText>
        </View>
      </FadeInView>

      <FadeInView style={styles.card} delay={200}>
        <ThemedText type="defaultSemiBold">Quick Settings</ThemedText>
        <Pressable style={styles.toggleRow} onPress={() => setNotifications(!notifications)}>
          <ThemedText style={styles.cardText}>Notifications</ThemedText>
          <ThemedText style={styles.toggleText}>{notifications ? 'On' : 'Off'}</ThemedText>
        </Pressable>
        <Pressable style={styles.toggleRow} onPress={() => setSoundOn(!soundOn)}>
          <ThemedText style={styles.cardText}>Sounds</ThemedText>
          <ThemedText style={styles.toggleText}>{soundOn ? 'On' : 'Off'}</ThemedText>
        </Pressable>
        <Pressable style={styles.toggleRow} onPress={() => setFocusMode(!focusMode)}>
          <ThemedText style={styles.cardText}>Focus Mode</ThemedText>
          <ThemedText style={styles.toggleText}>{focusMode ? 'On' : 'Off'}</ThemedText>
        </Pressable>
      </FadeInView>

      <FadeInView style={styles.card} delay={240}>
        <ThemedText type="defaultSemiBold">Account</ThemedText>
        <ThemedText style={styles.cardText}>Connected to Koder Cloud</ThemedText>
      </FadeInView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 12,
    gap: 16,
  },
  header: {
    gap: 6,
  },
  subtitle: {
    color: '#9aa3ad',
  },
  heroCard: {
    borderRadius: 18,
    padding: 18,
    backgroundColor: '#151a20',
    borderWidth: 1,
    borderColor: '#202633',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  levelBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#c8ff2f',
  },
  levelBadgeText: {
    fontSize: 12,
    color: '#0b0f14',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  statCard: {
    flex: 1,
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: '#151a20',
    borderWidth: 1,
    borderColor: '#202633',
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  toggleText: {
    color: '#c8ff2f',
    fontSize: 13,
  },
  card: {
    borderRadius: 16,
    padding: 16,
    backgroundColor: '#151a20',
    gap: 8,
    borderWidth: 1,
    borderColor: '#202633',
  },
  cardText: {
    color: '#9aa3ad',
  },
});
