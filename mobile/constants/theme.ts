/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const accent = '#8B5CF6';
const background = '#0B0F1A';
const textPrimary = '#F5F7FA';
const textMuted = '#A1A7B3';
const border = '#20253A';

export const Colors = {
  light: {
    text: textPrimary,
    background,
    tint: accent,
    icon: textMuted,
    tabIconDefault: textMuted,
    tabIconSelected: accent,
    border,
  },
  dark: {
    text: textPrimary,
    background,
    tint: accent,
    icon: textMuted,
    tabIconDefault: textMuted,
    tabIconSelected: accent,
    border,
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: 'SpaceGrotesk_400Regular',
    serif: 'SpaceGrotesk_400Regular',
    rounded: 'SpaceGrotesk_700Bold',
    mono: 'SpaceGrotesk_400Regular',
  },
  default: {
    sans: 'SpaceGrotesk_400Regular',
    serif: 'SpaceGrotesk_400Regular',
    rounded: 'SpaceGrotesk_700Bold',
    mono: 'SpaceGrotesk_400Regular',
  },
  web: {
    sans: "Space Grotesk, system-ui, -apple-system, 'Segoe UI', sans-serif",
    serif: "Space Grotesk, Georgia, serif",
    rounded: "Space Grotesk, system-ui, sans-serif",
    mono: "Space Grotesk, SFMono-Regular, Menlo, monospace",
  },
});
