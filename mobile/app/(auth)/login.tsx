import React from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { FadeInView } from '@/components/fade-in-view';

export default function LoginScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const palette = Colors[colorScheme ?? 'light'];

  return (
    <ThemedView style={styles.container}>
      <FadeInView style={styles.hero}>
        <View style={styles.heroGlow} />
        <ThemedText type="title" style={styles.title}>Welcome to Koder Kids</ThemedText>
        <ThemedText style={styles.subtitle}>
          Learn with fun quests, bright rewards, and friendly lessons.
        </ThemedText>
      </FadeInView>

      <FadeInView style={styles.card} delay={120}>
        <ThemedText type="defaultSemiBold">Login</ThemedText>
        <TextInput
          placeholder="Email"
          placeholderTextColor="#64748b"
          style={[styles.input, { color: palette.text }]}
        />
        <TextInput
          placeholder="Password"
          placeholderTextColor="#64748b"
          secureTextEntry
          style={[styles.input, { color: palette.text }]}
        />
        <Pressable
          style={[styles.primaryButton, { backgroundColor: palette.tint }]}
          onPress={() => router.replace('/(tabs)')}
        >
          <ThemedText style={styles.primaryText}>Log in</ThemedText>
        </Pressable>
        <Pressable style={styles.secondaryButton} onPress={() => router.replace('/(tabs)')}>
          <ThemedText style={styles.secondaryText}>Continue as Guest</ThemedText>
        </Pressable>
      </FadeInView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 12,
    gap: 24,
  },
  hero: {
    borderRadius: 24,
    padding: 22,
    backgroundColor: '#151a20',
    overflow: 'hidden',
  },
  heroGlow: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(200,255,47,0.15)',
    top: -80,
    right: -60,
  },
  title: {
    fontFamily: Fonts.rounded,
    color: '#F5F7FA',
  },
  subtitle: {
    marginTop: 8,
    color: '#9AA3AD',
  },
  card: {
    borderRadius: 20,
    padding: 20,
    gap: 12,
    backgroundColor: '#161c24',
    borderWidth: 1,
    borderColor: '#202633',
  },
  input: {
    height: 48,
    borderRadius: 12,
    paddingHorizontal: 14,
    backgroundColor: '#0f141b',
    borderWidth: 1,
    borderColor: '#222a35',
  },
  primaryButton: {
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },
  primaryText: {
    fontWeight: '700',
    color: '#0b0f14',
  },
  secondaryButton: {
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#2a3240',
  },
  secondaryText: {
    color: '#9AA3AD',
  },
});
