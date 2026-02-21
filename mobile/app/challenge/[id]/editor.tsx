import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { Link, useLocalSearchParams } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { getChallengeById } from '@/data/challenges';
import { FadeInView } from '@/components/fade-in-view';

export default function ChallengeEditorScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const challenge = getChallengeById(String(id || ''));
  const [code, setCode] = useState(challenge?.starterCode || '');
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<'idle' | 'pass' | 'fail'>('idle');

  const lineNumbers = useMemo(() => {
    const total = Math.max(1, code.split('\n').length);
    return Array.from({ length: total }, (_, i) => i + 1).join('\n');
  }, [code]);

  const runTests = async () => {
    setRunning(true);
    setResult('idle');
    await new Promise((resolve) => setTimeout(resolve, 800));
    const pass = code.length > 20;
    setResult(pass ? 'pass' : 'fail');
    setRunning(false);
  };

  if (!challenge) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText type="title">Challenge not found</ThemedText>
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
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <FadeInView style={styles.header}>
          <ThemedText type="title">{challenge.title}</ThemedText>
          <ThemedText style={styles.subtitle}>Write your solution below.</ThemedText>
        </FadeInView>

        <FadeInView style={styles.editorCard} delay={80}>
          <View style={styles.editorHeader}>
            <ThemedText style={styles.editorHeaderText}>solution.js</ThemedText>
            <ThemedText style={styles.editorHeaderText}>JavaScript</ThemedText>
          </View>
          <View style={styles.editorBody}>
            <ThemedText style={styles.lineNumbers}>{lineNumbers}</ThemedText>
            <TextInput
              style={styles.codeInput}
              value={code}
              onChangeText={setCode}
              multiline
              textAlignVertical="top"
              autoCapitalize="none"
              autoCorrect={false}
              spellCheck={false}
            />
          </View>
          <View style={styles.editorFooter}>
            <Pressable style={styles.runButton} onPress={runTests} disabled={running}>
              <ThemedText style={styles.runButtonText}>{running ? 'Running...' : 'Run Tests'}</ThemedText>
            </Pressable>
            {result === 'pass' && <ThemedText style={styles.passText}>All tests passed!</ThemedText>}
            {result === 'fail' && <ThemedText style={styles.failText}>Tests failed. Try again.</ThemedText>}
          </View>
        </FadeInView>

        <Link href={`/challenge/${challenge.id}`} asChild>
          <Pressable style={styles.backButton}>
            <ThemedText type="link">Back to Challenge</ThemedText>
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
  scroll: {
    gap: 16,
    paddingBottom: 40,
  },
  header: {
    gap: 6,
  },
  subtitle: {
    color: '#9aa3ad',
  },
  editorCard: {
    borderRadius: 16,
    backgroundColor: '#151a20',
    borderWidth: 1,
    borderColor: '#202633',
    overflow: 'hidden',
  },
  editorHeader: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#202633',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  editorHeaderText: {
    fontSize: 12,
    color: '#9aa3ad',
  },
  editorBody: {
    flexDirection: 'row',
    padding: 12,
    gap: 10,
  },
  lineNumbers: {
    fontSize: 12,
    color: '#475569',
    textAlign: 'right',
  },
  codeInput: {
    flex: 1,
    minHeight: 200,
    color: '#e2e8f0',
    fontSize: 13,
  },
  editorFooter: {
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: '#202633',
    gap: 8,
  },
  runButton: {
    backgroundColor: '#c8ff2f',
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
  },
  runButtonText: {
    color: '#0b0f14',
    fontWeight: '700',
  },
  passText: {
    color: '#22c55e',
  },
  failText: {
    color: '#f87171',
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
  },
});
