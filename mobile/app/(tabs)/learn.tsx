import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Link } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { fetchFromApi } from '@/lib/api';
import { fallbackLanguages, LearnLanguage } from '@/data/learn-fallback';
import { FadeInView } from '@/components/fade-in-view';

type ApiLanguage = {
  id: string;
  name: string;
  slug: string;
  description: string;
};

export default function LearnScreen() {
  const [languages, setLanguages] = useState<ApiLanguage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFromApi('/learn/languages')
      .then((data) => setLanguages(data.languages || []))
      .catch(() => setLanguages([]))
      .finally(() => setLoading(false));
  }, []);

  const fallback: LearnLanguage[] = fallbackLanguages;
  const displayLanguages = languages.length > 0 ? languages : fallback;

  return (
    <ThemedView style={styles.container}>
      <FadeInView style={styles.header}>
        <ThemedText type="title">Learn</ThemedText>
        <ThemedText style={styles.subtitle}>
          Short lessons with simple examples for kids.
        </ThemedText>
        <View style={styles.headerRow}>
          <View style={styles.headerChip}>
            <ThemedText style={styles.headerChipText}>4 languages</ThemedText>
          </View>
          <View style={styles.headerChipAlt}>
            <ThemedText style={styles.headerChipText}>Kid friendly</ThemedText>
          </View>
        </View>
      </FadeInView>

      {loading && languages.length === 0 ? (
        <ThemedText style={styles.loading}>Loading lessons...</ThemedText>
      ) : null}

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {displayLanguages.map((lang, index) => (
          <FadeInView key={lang.slug} delay={60 * index}>
            <Link href={`/learn/${lang.slug}`} asChild>
              <Pressable style={styles.card}>
                <View style={styles.cardHeader}>
                  <ThemedText type="defaultSemiBold">{lang.name}</ThemedText>
                  <View style={styles.chip}>
                    <ThemedText style={styles.chipText}>Topics</ThemedText>
                  </View>
                </View>
                <ThemedText style={styles.cardText}>{lang.description}</ThemedText>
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
  loading: {
    marginTop: 12,
    color: '#9aa3ad',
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
  cardText: {
    color: '#9aa3ad',
  },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: '#202633',
  },
  chipText: {
    fontSize: 12,
    color: '#c8ff2f',
  },
});
