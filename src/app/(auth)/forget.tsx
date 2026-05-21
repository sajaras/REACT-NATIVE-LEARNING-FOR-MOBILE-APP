// src/app/(auth)/forget.tsx
import { ThemedText } from '@/components/themed-text';
import { Link } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function ForgetPasswordScreen() {
  return (
    <View style={styles.center}>
      <ThemedText type="subtitle">Reset Credentials</ThemedText>
      <Link href="/login">
        <ThemedText type="linkPrimary">← Back to Login</ThemedText>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 }
});