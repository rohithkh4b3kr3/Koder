import React from 'react';
import { SafeAreaView, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

type TopBarProps = {
  title?: string;
};

export function TopBar({ title = 'Koder' }: TopBarProps) {
  const colorScheme = useColorScheme();
  const palette = Colors[colorScheme ?? 'light'];

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: palette.background }]}>
      <View style={[styles.bar, { borderBottomColor: palette.border }]}>
        <ThemedText style={styles.title}>{title}</ThemedText>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#0B0F1A',
  },
  bar: {
    height: 80,
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#f8fafc',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
});
