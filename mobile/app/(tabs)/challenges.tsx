import React from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Link } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { challenges } from '@/data/challenges';
import { FadeInView } from '@/components/fade-in-view';
import { useUserProgress } from '@/hooks/use-user-progress';

export default function ChallengesScreen() {
  const { data } = useUserProgress();
  const completedCount = challenges.filter((c) => data.completedChallengeIds.includes(c.id)).length;

  return (
    <ThemedView style={styles.container}>
      <FadeInView style={styles.header}>
        <ThemedText type="title">Challenges</ThemedText>
        <ThemedText style={styles.subtitle}>
          Pick a quest and earn stars. Each challenge has hints and sample tests.
        </ThemedText>
        <View style={styles.headerRow}>
          <View style={styles.headerChip}>
            <ThemedText style={styles.headerChipText}>{completedCount}/{challenges.length} done</ThemedText>
          </View>
          <View style={styles.headerChipAlt}>
            <ThemedText style={styles.headerChipText}>New this week</ThemedText>
          </View>
        </View>
      </FadeInView>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {challenges.map((challenge, index) => {
          const completed = data.completedChallengeIds.includes(challenge.id);
          return (
          <FadeInView key={challenge.id} delay={60 * index}>
            <Link href={`/challenge/${challenge.id}`} asChild>
              <Pressable style={styles.card}>
                <View style={styles.cardHeader}>
                  <View style={styles.cardTitleWrap}>
                    <ThemedText type="defaultSemiBold">{challenge.title}</ThemedText>
                    <ThemedText style={styles.cardMeta}>Quest {challenge.id}</ThemedText>
                  </View>
                  <View style={styles.badge}>
                    <ThemedText style={styles.badgeText}>
                      {completed ? 'Completed' : challenge.difficulty}
                    </ThemedText>
                  </View>
                </View>
                <ThemedText style={styles.cardText}>{challenge.description}</ThemedText>
                <View style={styles.tagRow}>
                  {challenge.tags.map((tag) => (
                    <View key={`${challenge.id}-${tag}`} style={styles.tag}>
                      <ThemedText style={styles.tagText}>{tag}</ThemedText>
                    </View>
                  ))}
                </View>
              </Pressable>
            </Link>
          </FadeInView>
        )})}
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
    marginTop: 8,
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
    gap: 12,
  },
  card: {
    borderRadius: 16,
    padding: 16,
    backgroundColor: '#151a20',
    gap: 10,
    borderWidth: 1,
    borderColor: '#202633',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitleWrap: {
    gap: 2,
  },
  cardMeta: {
    fontSize: 12,
    color: '#9aa3ad',
  },
  cardText: {
    color: '#9aa3ad',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: '#202633',
  },
  badgeText: {
    fontSize: 12,
    color: '#c8ff2f',
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: '#0f141b',
  },
  tagText: {
    fontSize: 12,
    color: '#9aa3ad',
  },
});
