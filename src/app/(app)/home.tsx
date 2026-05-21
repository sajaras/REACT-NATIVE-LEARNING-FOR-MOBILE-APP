// src/app/(app)/home.tsx
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import React from 'react';
import { StyleSheet } from 'react-native';

export default function UserAppDashboardHome() {
  return (
    <ThemedView style={styles.center}>
      <ThemedText type="title">Welcome Screen Layout</ThemedText>
      <ThemedText>Click the top left header bar icon button to toggle your drawer panels!</ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }
});