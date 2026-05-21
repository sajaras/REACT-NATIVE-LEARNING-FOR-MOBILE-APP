// src/app/_layout.tsx
import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import React from 'react';
import { useColorScheme } from 'react-native';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />

      {/* The root stack simply passes down paths to group layouts.
          We hide headers globally here so the sub-layouts can control them. */}
      <Stack screenOptions={{ headerShown: false }} />
    </ThemeProvider>
  );
}