import React from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Link } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { FadeInView } from '@/components/fade-in-view';
import { getLevelProgress } from '@/data/user-progress';
import { useUserProgress } from '@/hooks/use-user-progress';
import { TopBar } from '@/components/top-bar';

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const palette = Colors[colorScheme ?? 'light'];
  const { data } = useUserProgress();
  const { level, levelXP, toNext, percent } = getLevelProgress(data.totalXP);

  return (
    <ThemedView style={styles.container}>
      <TopBar title="Koder" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <View style={[styles.pageBox, { borderColor: palette.border }]}>
        <FadeInView style={[styles.hero, { borderColor: palette.border }]}>
          <View style={styles.heroStripe} />
          <View style={styles.heroStripeAccent} />
            <ThemedText style={styles.welcome}>Good morning, {data.username}</ThemedText>
            <ThemedText type="title" style={styles.heroTitle}>Koder Kids</ThemedText>
            <ThemedText style={styles.heroSubtitle}>
              Learn coding step by step. Start with a quest or a lesson.
            </ThemedText>
          </FadeInView>

          <FadeInView style={styles.section} delay={80}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>Start Here</ThemedText>
            <View style={styles.actionStack}>
              <Link href="/(tabs)/challenges" asChild>
                <Pressable style={[styles.primaryAction, { backgroundColor: palette.tint }]}>
                  <ThemedText type="defaultSemiBold" style={styles.primaryTitle}>Start a Challenge</ThemedText>
                  <ThemedText style={styles.primarySubtitle}>Earn stars and XP</ThemedText>
                </Pressable>
              </Link>
              <Link href="/(tabs)/learn" asChild>
                <Pressable style={[styles.secondaryAction, { borderColor: palette.border }]}>
                  <ThemedText type="defaultSemiBold" style={styles.secondaryTitle}>Learn a Topic</ThemedText>
                  <ThemedText style={styles.cardText}>Short lessons for kids</ThemedText>
                </Pressable>
              </Link>
            </View>
          </FadeInView>

          <FadeInView style={styles.section} delay={140}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>Today’s Mission</ThemedText>
            <View style={[styles.missionCard, { borderColor: palette.border }]}>
              <ThemedText type="defaultSemiBold" style={styles.missionTitle}>Write a tiny function</ThemedText>
              <ThemedText style={styles.cardText}>
                Reverse a word, add numbers, or spot a palindrome.
              </ThemedText>
              <Link href="/(tabs)/challenges" asChild>
                <Pressable style={styles.missionButton}>
                  <ThemedText type="defaultSemiBold" style={styles.missionButtonText}>Go to Challenges</ThemedText>
                </Pressable>
              </Link>
            </View>
          </FadeInView>

          <FadeInView style={styles.section} delay={200}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>Your Progress</ThemedText>
            <View style={[styles.progressCard, { borderColor: palette.border }]}>
              <View style={styles.progressHeader}>
                <ThemedText type="defaultSemiBold">Level {level}</ThemedText>
                <ThemedText style={styles.progressMeta}>{levelXP} / 100 XP</ThemedText>
              </View>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { backgroundColor: palette.tint, width: `${percent}%` }]} />
              </View>
              <View style={styles.progressRow}>
                <View style={styles.progressChip}>
                  <ThemedText style={styles.progressChipText}>{data.stars} stars</ThemedText>
                </View>
                <View style={styles.progressChip}>
                  <ThemedText style={styles.progressChipText}>{data.badges} badges</ThemedText>
                </View>
                <View style={styles.progressChip}>
                  <ThemedText style={styles.progressChipText}>{toNext} XP to level up</ThemedText>
                </View>
              </View>
            </View>
          </FadeInView>

          <FadeInView style={styles.section} delay={240}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>Weekly Goal</ThemedText>
            <View style={[styles.progressCard, { borderColor: palette.border }]}>
              <View style={styles.progressHeader}>
                <ThemedText type="defaultSemiBold">Weekly XP</ThemedText>
                <ThemedText style={styles.progressMeta}>{data.weeklyXP} / 200 XP</ThemedText>
              </View>
              <View style={styles.progressBar}>
                <View
                  style={[
                    styles.progressFill,
                    { backgroundColor: palette.tint, width: `${Math.min(100, (data.weeklyXP / 200) * 100)}%` }
                  ]}
                />
              </View>
              <ThemedText style={styles.cardText}>Keep practicing to hit your weekly goal.</ThemedText>
            </View>
          </FadeInView>

          <FadeInView style={styles.section} delay={280}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>Badges</ThemedText>
            <View style={styles.badgeRow}>
              <View style={styles.badgeBox}>
                <ThemedText style={styles.badgeEmoji}>⭐</ThemedText>
                <ThemedText style={styles.badgeLabel}>First Star</ThemedText>
              </View>
              <View style={styles.badgeBox}>
                <ThemedText style={styles.badgeEmoji}>🔥</ThemedText>
                <ThemedText style={styles.badgeLabel}>Streak 3</ThemedText>
              </View>
              <View style={styles.badgeBox}>
                <ThemedText style={styles.badgeEmoji}>🧠</ThemedText>
                <ThemedText style={styles.badgeLabel}>Logic Pro</ThemedText>
              </View>
            </View>
          </FadeInView>

          <FadeInView style={styles.section} delay={320}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>Next Lesson</ThemedText>
            <View style={[styles.missionCard, { borderColor: palette.border }]}>
              <ThemedText type="defaultSemiBold" style={styles.missionTitle}>JavaScript Basics</ThemedText>
              <ThemedText style={styles.cardText}>Learn variables and simple math.</ThemedText>
              <Link href="/(tabs)/learn" asChild>
                <Pressable style={styles.missionButton}>
                  <ThemedText type="defaultSemiBold" style={styles.missionButtonText}>Start Lesson</ThemedText>
                </Pressable>
              </Link>
            </View>
          </FadeInView>

          <FadeInView style={styles.section} delay={360}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>More</ThemedText>
            <View style={styles.exploreRow}>
              <Link href="/(tabs)/projects" asChild>
                <Pressable style={[styles.exploreChip, { borderColor: palette.border }]}>
                  <ThemedText style={styles.exploreText}>Projects</ThemedText>
                </Pressable>
              </Link>
              <Link href="/(tabs)/community" asChild>
                <Pressable style={[styles.exploreChip, { borderColor: palette.border }]}>
                  <ThemedText style={styles.exploreText}>Community</ThemedText>
                </Pressable>
              </Link>
            </View>
          </FadeInView>
          </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    paddingTop: 24,
    paddingHorizontal: 20,
    paddingBottom: 40,
    gap: 16,
  },
  pageBox: {
    backgroundColor: '#10151d',
    borderRadius: 24,
    borderWidth: 1,
    padding: 16,
    gap: 16,
  },
  hero: {
    borderRadius: 20,
    padding: 16,
    backgroundColor: '#151a20',
    borderWidth: 1,
  },
  heroStripe: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: 4,
    width: '60%',
    backgroundColor: '#C8FF2F',
    borderTopLeftRadius: 20,
  },
  heroStripeAccent: {
    position: 'absolute',
    top: 0,
    right: 0,
    height: 4,
    width: '40%',
    backgroundColor: '#3B82F6',
    borderTopRightRadius: 20,
  },
  welcome: {
    color: '#9aa3ad',
    fontSize: 12,
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  heroTitle: {
    fontSize: 26,
    fontFamily: Fonts.rounded,
  },
  heroSubtitle: {
    marginTop: 6,
    color: '#9aa3ad',
  },
  section: {
    gap: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  actionStack: {
    gap: 12,
  },
  primaryAction: {
    padding: 16,
    borderRadius: 16,
  },
  secondaryAction: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    backgroundColor: '#151a20',
  },
  primaryTitle: {
    color: '#0b0f14',
    fontSize: 16,
  },
  primarySubtitle: {
    color: '#0b0f14',
    marginTop: 4,
  },
  secondaryTitle: {
    fontSize: 16,
  },
  cardText: {
    fontSize: 14,
    color: '#9aa3ad',
  },
  missionCard: {
    borderRadius: 16,
    padding: 16,
    backgroundColor: '#151a20',
    borderWidth: 1,
    gap: 8,
  },
  missionTitle: {
    fontSize: 16,
  },
  missionButton: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: '#C8FF2F',
  },
  missionButtonText: {
    fontSize: 14,
    color: '#f8fafc',
  },
  progressCard: {
    borderRadius: 16,
    padding: 16,
    backgroundColor: '#151a20',
    borderWidth: 1,
    gap: 8,
  },
  progressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressMeta: {
    fontSize: 12,
    color: '#9aa3ad',
  },
  progressBar: {
    height: 8,
    borderRadius: 999,
    backgroundColor: '#202633',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    width: '20%',
    borderRadius: 999,
  },
  progressRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  progressChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: '#202633',
  },
  progressChipText: {
    fontSize: 12,
    color: '#3B82F6',
  },
  exploreRow: {
    flexDirection: 'row',
    gap: 12,
  },
  exploreChip: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: 'center',
    borderWidth: 1,
    backgroundColor: '#151a20',
  },
  exploreText: {
    color: '#8B5CF6',
    fontSize: 14,
  },
  badgeEmoji: {
    fontSize: 18,
  },
  badgeLabel: {
    fontSize: 12,
    color: '#9aa3ad',
    marginTop: 4,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 10,
  },
  badgeBox: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#151a20',
    borderWidth: 1,
    borderColor: '#202633',
  },
});