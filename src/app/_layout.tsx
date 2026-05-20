// src/app/_layout.tsx
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import React from 'react';
import { useColorScheme } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      {/* Optional template splash screen overlay */}
      <AnimatedSplashOverlay />

      {/* Changing from <AppTabs /> to a real native <Stack> navigator.
        This provides the structural foundation to push and pull screens.
      */}
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: colorScheme === 'dark' ? '#1a1a1a' : '#007AFF',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        {/* Your primary home landing screen */}
        <Stack.Screen 
          name="index" 
          options={{ title: 'Home Dashboard' }} 
        />
        
        {/* Your test routing screen */}
        <Stack.Screen 
          name="test/index" 
          options={{ title: 'API Test Page' }} 
        />
      </Stack>
    </ThemeProvider>
  );
}