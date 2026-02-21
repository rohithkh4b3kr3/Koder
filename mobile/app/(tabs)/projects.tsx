import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { FadeInView } from '@/components/fade-in-view';

const projects = [
  {
    id: 'py-mini-1',
    name: 'Number Guessing Game',
    difficulty: 'Easy',
    description: 'Build a game with loops and conditionals.',
    status: 'In Progress',
    xp: 50,
  },
  {
    id: 'py-mini-2',
    name: 'Quiz Application',
    difficulty: 'Medium',
    description: 'Create a quiz that tracks scores and shows results.',
    status: 'Locked',
    xp: 100,
  },
  {
    id: 'capstone-1',
    name: 'Habit Tracker',
    difficulty: 'Hard',
    description: 'Track habits, streaks, and earn XP rewards.',
    status: 'Locked',
    xp: 200,
  },
];

export default function ProjectsScreen() {
  return (
    <ThemedView style={styles.container}>
      <FadeInView style={styles.header}>
        <ThemedText type="title">Projects</ThemedText>
        <ThemedText style={styles.subtitle}>Build real apps and earn big XP.</ThemedText>
        <View style={styles.headerRow}>
          <View style={styles.headerChip}>
            <ThemedText style={styles.headerChipText}>3 projects</ThemedText>
          </View>
          <View style={styles.headerChipAlt}>
            <ThemedText style={styles.headerChipText}>New soon</ThemedText>
          </View>
        </View>
      </FadeInView>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {projects.map((project, index) => (
          <FadeInView key={project.id} delay={60 * index}>
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <View>
                  <ThemedText type="defaultSemiBold">{project.name}</ThemedText>
                  <ThemedText style={styles.cardMeta}>{project.difficulty} • {project.xp} XP</ThemedText>
                </View>
                <View style={styles.statusChip}>
                  <ThemedText style={styles.statusText}>{project.status}</ThemedText>
                </View>
              </View>
              <ThemedText style={styles.cardText}>{project.description}</ThemedText>
            </View>
          </FadeInView>
        ))}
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
    gap: 12,
  },
  card: {
    borderRadius: 16,
    padding: 16,
    backgroundColor: '#151a20',
    borderWidth: 1,
    borderColor: '#202633',
    gap: 8,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardMeta: {
    fontSize: 12,
    color: '#9aa3ad',
  },
  cardText: {
    color: '#9aa3ad',
  },
  statusChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: '#202633',
  },
  statusText: {
    fontSize: 12,
    color: '#c8ff2f',
  },
});
