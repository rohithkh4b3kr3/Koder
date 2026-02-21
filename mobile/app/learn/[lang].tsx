import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Link, useLocalSearchParams } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { fetchFromApi } from '@/lib/api';
import { getFallbackLanguage, LearnLanguage } from '@/data/learn-fallback';
import { FadeInView } from '@/components/fade-in-view';

type Topic = {
  id?: string;
  title: string;
  slug: string;
};

type Language = Omit<LearnLanguage, 'topics'> & { topics?: LearnLanguage['topics'] };

export default function LearnLanguageScreen() {
  const { lang } = useLocalSearchParams<{ lang?: string }>();
  const [language, setLanguage] = useState<Language | null>(null);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [loading, setLoading] = useState(true);

  const fallbackLanguage = useMemo(() => getFallbackLanguage(String(lang || '')), [lang]);

  useEffect(() => {
    if (!lang) return;
    fetchFromApi(`/learn/${lang}/topics`)
      .then((data) => {
        setLanguage(data.language);
        setTopics(data.topics || []);
      })
      .catch(() => {
        setLanguage(fallbackLanguage || null);
        setTopics(fallbackLanguage?.topics || []);
      })
      .finally(() => setLoading(false));
  }, [lang, fallbackLanguage]);

  if (!language && loading) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Loading topics...</ThemedText>
      </ThemedView>
    );
  }

  if (!language) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText type="title">Language not found</ThemedText>
        <Link href="/(tabs)/learn" asChild>
          <Pressable style={styles.backButton}>
            <ThemedText type="link">Back to Learn</ThemedText>
          </Pressable>
        </Link>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <FadeInView style={styles.header}>
        <ThemedText type="title">{language.name}</ThemedText>
        <ThemedText style={styles.subtitle}>{language.description}</ThemedText>
        <View style={styles.headerRow}>
          <View style={styles.headerChip}>
            <ThemedText style={styles.headerChipText}>{topics.length} topics</ThemedText>
          </View>
          <View style={styles.headerChipAlt}>
            <ThemedText style={styles.headerChipText}>Short lessons</ThemedText>
          </View>
        </View>
      </FadeInView>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {topics.map((topic, index) => (
          <FadeInView key={topic.slug} delay={60 * index}>
            <Link href={`/learn/${language.slug}/${topic.slug}`} asChild>
              <Pressable style={styles.card}>
                <View style={styles.cardHeader}>
                  <View style={styles.step}>
                    <ThemedText style={styles.stepText}>{index + 1}</ThemedText>
                  </View>
                  <ThemedText type="defaultSemiBold">{topic.title}</ThemedText>
                </View>
                <ThemedText style={styles.cardText}>Tap to read and practice.</ThemedText>
              </Pressable>
            </Link>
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
    marginTop: 6,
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
    gap: 8,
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
    alignItems: 'center',
    gap: 12,
  },
  step: {
    height: 28,
    width: 28,
    borderRadius: 14,
    backgroundColor: '#202633',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepText: {
    fontSize: 12,
    color: '#c8ff2f',
  },
  cardText: {
    color: '#9aa3ad',
  },
  backButton: {
    marginTop: 12,
  },
});
