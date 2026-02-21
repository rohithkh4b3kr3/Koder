import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Link, useLocalSearchParams } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { fetchFromApi } from '@/lib/api';
import { getFallbackTopic } from '@/data/learn-fallback';
import { MarkdownContent } from '@/components/markdown-content';
import { FadeInView } from '@/components/fade-in-view';

type ApiTopic = {
  title: string;
  slug: string;
  content: string;
};

export default function LearnTopicScreen() {
  const { lang, topic } = useLocalSearchParams<{ lang?: string; topic?: string }>();
  const [topicData, setTopicData] = useState<ApiTopic | null>(null);
  const [loading, setLoading] = useState(true);

  const fallbackTopic = useMemo(
    () => getFallbackTopic(String(lang || ''), String(topic || '')),
    [lang, topic]
  );

  useEffect(() => {
    if (!lang || !topic) return;
    fetchFromApi(`/learn/${lang}/${topic}`)
      .then((data) => setTopicData(data.topic))
      .catch(() => setTopicData(fallbackTopic || null))
      .finally(() => setLoading(false));
  }, [lang, topic, fallbackTopic]);

  if (loading && !topicData) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Loading lesson...</ThemedText>
      </ThemedView>
    );
  }

  if (!topicData) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText type="title">Lesson not found</ThemedText>
        <Link href={`/learn/${lang}`} asChild>
          <Pressable style={styles.backButton}>
            <ThemedText type="link">Back to Topics</ThemedText>
          </Pressable>
        </Link>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <FadeInView style={styles.header}>
          <ThemedText type="title">{topicData.title}</ThemedText>
          <ThemedText style={styles.subtitle}>Learn, try it, then practice.</ThemedText>
        </FadeInView>
        <FadeInView style={styles.lessonCard} delay={80}>
          <MarkdownContent content={topicData.content} />
        </FadeInView>
        <Link href={`/learn/${lang}`} asChild>
          <Pressable style={styles.backButton}>
            <ThemedText type="link">Back to Topics</ThemedText>
          </Pressable>
        </Link>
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
    paddingBottom: 40,
    gap: 16,
  },
  header: {
    gap: 6,
  },
  subtitle: {
    color: '#9aa3ad',
  },
  lessonCard: {
    borderRadius: 16,
    padding: 16,
    backgroundColor: '#151a20',
    borderWidth: 1,
    borderColor: '#202633',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 2,
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
  },
});
