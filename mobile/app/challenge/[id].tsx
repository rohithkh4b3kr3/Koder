import React from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Link, useLocalSearchParams } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { getChallengeById } from '@/data/challenges';
import { FadeInView } from '@/components/fade-in-view';

export default function ChallengeDetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const challenge = getChallengeById(String(id || ''));

  if (!challenge) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText type="title">Challenge not found</ThemedText>
        <ThemedText style={styles.subtitle}>Pick a quest from the Challenges tab.</ThemedText>
        <Link href="/(tabs)/challenges" asChild>
          <Pressable style={styles.backButton}>
            <ThemedText type="link">Back to Challenges</ThemedText>
          </Pressable>
        </Link>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <FadeInView style={styles.header}>
          <ThemedText type="title">{challenge.title}</ThemedText>
          <ThemedText style={styles.subtitle}>{challenge.description}</ThemedText>
          <View style={styles.headerRow}>
            <View style={styles.headerChip}>
              <ThemedText style={styles.headerChipText}>Quest {challenge.id}</ThemedText>
            </View>
            <View style={styles.headerChipAlt}>
              <ThemedText style={styles.headerChipText}>{challenge.difficulty}</ThemedText>
            </View>
            <View style={styles.headerChip}>
              <ThemedText style={styles.headerChipText}>
                {Math.round(challenge.timeLimitSec / 60)} min
              </ThemedText>
            </View>
          </View>
        </FadeInView>

        <FadeInView style={styles.card} delay={80}>
          <ThemedText type="defaultSemiBold">Mission</ThemedText>
          <ThemedText style={styles.cardText}>{challenge.prompt}</ThemedText>
          <View style={styles.example}>
            <ThemedText style={styles.exampleText}>Input: {challenge.exampleInput}</ThemedText>
            <ThemedText style={styles.exampleText}>Output: {challenge.exampleOutput}</ThemedText>
          </View>
        </FadeInView>

        <FadeInView style={styles.card} delay={140}>
          <ThemedText type="defaultSemiBold">Hints</ThemedText>
          {challenge.hints.map((hint, index) => (
            <ThemedText key={`${challenge.id}-hint-${index}`} style={styles.cardText}>
              {index + 1}. {hint}
            </ThemedText>
          ))}
        </FadeInView>

        <FadeInView style={styles.card} delay={200}>
          <ThemedText type="defaultSemiBold">Sample Tests</ThemedText>
          {challenge.tests.map((test, index) => (
            <View key={`${challenge.id}-test-${index}`} style={styles.testRow}>
              <ThemedText style={styles.testLabel}>Input</ThemedText>
              <ThemedText style={styles.testText}>{test.input}</ThemedText>
              <ThemedText style={styles.testLabel}>Output</ThemedText>
              <ThemedText style={styles.testText}>{test.output}</ThemedText>
              <ThemedText style={styles.testHint}>{test.explanation}</ThemedText>
            </View>
          ))}
        </FadeInView>

        <FadeInView style={styles.actionRow} delay={240}>
          <Link href={`/challenge/${challenge.id}/editor`} asChild>
            <Pressable style={styles.primaryButton}>
              <ThemedText type="defaultSemiBold" style={styles.primaryButtonText}>Open IDE</ThemedText>
            </Pressable>
          </Link>
          <Link href="/(tabs)/challenges" asChild>
            <Pressable style={styles.secondaryButton}>
              <ThemedText type="defaultSemiBold" style={styles.secondaryButtonText}>Back</ThemedText>
            </Pressable>
          </Link>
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
  content: {
    gap: 16,
    paddingBottom: 40,
  },
  header: {
    gap: 8,
  },
  subtitle: {
    color: '#9aa3ad',
  },
  headerRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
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
  card: {
    borderRadius: 16,
    padding: 16,
    backgroundColor: '#151a20',
    gap: 10,
    borderWidth: 1,
    borderColor: '#202633',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  cardText: {
    color: '#9aa3ad',
  },
  example: {
    marginTop: 6,
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#0f141b',
    gap: 4,
  },
  exampleText: {
    fontSize: 14,
  },
  testRow: {
    padding: 10,
    borderRadius: 12,
    backgroundColor: '#0f141b',
    gap: 2,
  },
  testLabel: {
    fontSize: 12,
    color: '#c8ff2f',
  },
  testText: {
    fontSize: 14,
  },
  testHint: {
    fontSize: 12,
    color: '#9aa3ad',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: '#c8ff2f',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#0b0f14',
  },
  secondaryButton: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#202633',
    backgroundColor: '#151a20',
  },
  secondaryButtonText: {
    color: '#c8ff2f',
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
  },
});
