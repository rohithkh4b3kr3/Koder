import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { FadeInView } from '@/components/fade-in-view';

const clubs = [
  { id: 'club-1', name: 'Pixel Pioneers', members: 14, level: 3 },
  { id: 'club-2', name: 'Logic Legends', members: 22, level: 5 },
  { id: 'club-3', name: 'Loop Heroes', members: 9, level: 2 },
];

const leaderboard = [
  { id: 'kid-1', name: 'Ava', xp: 420 },
  { id: 'kid-2', name: 'Leo', xp: 380 },
  { id: 'kid-3', name: 'Maya', xp: 355 },
  { id: 'kid-4', name: 'Zane', xp: 330 },
];

export default function CommunityScreen() {
  return (
    <ThemedView style={styles.container}>
      <FadeInView style={styles.header}>
        <ThemedText type="title">Community</ThemedText>
        <ThemedText style={styles.subtitle}>Clubs, friends, and leaderboards.</ThemedText>
        <View style={styles.headerRow}>
          <View style={styles.headerChip}>
            <ThemedText style={styles.headerChipText}>Clubs</ThemedText>
          </View>
          <View style={styles.headerChipAlt}>
            <ThemedText style={styles.headerChipText}>Leaderboard</ThemedText>
          </View>
        </View>
      </FadeInView>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        <FadeInView style={styles.section} delay={80}>
          <ThemedText type="subtitle">Your Clubs</ThemedText>
          {clubs.map((club, index) => (
            <FadeInView key={club.id} delay={100 + index * 60}>
              <View style={styles.card}>
                <View style={styles.cardHeader}>
                  <ThemedText type="defaultSemiBold">{club.name}</ThemedText>
                  <View style={styles.levelChip}>
                    <ThemedText style={styles.levelChipText}>Lv {club.level}</ThemedText>
                  </View>
                </View>
                <ThemedText style={styles.cardText}>{club.members} members</ThemedText>
              </View>
            </FadeInView>
          ))}
        </FadeInView>

        <FadeInView style={styles.section} delay={220}>
          <ThemedText type="subtitle">Leaderboard</ThemedText>
          {leaderboard.map((kid, index) => (
            <FadeInView key={kid.id} delay={260 + index * 60}>
              <View style={styles.row}>
                <View style={styles.rank}>
                  <ThemedText style={styles.rankText}>#{index + 1}</ThemedText>
                </View>
                <View style={styles.rowBody}>
                  <ThemedText type="defaultSemiBold">{kid.name}</ThemedText>
                  <ThemedText style={styles.cardText}>{kid.xp} XP</ThemedText>
                </View>
                <View style={styles.starChip}>
                  <ThemedText style={styles.starChipText}>★</ThemedText>
                </View>
              </View>
            </FadeInView>
          ))}
        </FadeInView>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  header: {
    gap: 8,
  },
  subtitle: {
    color: '#9aa3ad',
  },
  headerRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  headerChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#202633',
  },
  headerChipAlt: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#1f2a13',
  },
  headerChipText: {
    fontSize: 12,
    color: '#c8ff2f',
  },
  list: {
    paddingVertical: 20,
    gap: 18,
  },
  section: {
    gap: 12,
  },
  card: {
    borderRadius: 16,
    padding: 16,
    backgroundColor: '#151a20',
    borderWidth: 1,
    borderColor: '#202633',
    gap: 6,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardText: {
    color: '#9aa3ad',
  },
  levelChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: '#202633',
  },
  levelChipText: {
    fontSize: 12,
    color: '#c8ff2f',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 16,
    backgroundColor: '#151a20',
    borderWidth: 1,
    borderColor: '#202633',
  },
  rank: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#202633',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rankText: {
    color: '#c8ff2f',
    fontSize: 12,
  },
  rowBody: {
    flex: 1,
  },
  starChip: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#1f2a13',
    alignItems: 'center',
    justifyContent: 'center',
  },
  starChipText: {
    color: '#c8ff2f',
    fontSize: 16,
  },
});
