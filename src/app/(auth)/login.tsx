// src/app/(auth)/login.tsx
import { ThemedText } from '@/components/themed-text';
import { Link } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function LoginScreen() {
  return (
    <View style={styles.center}>
      <ThemedText type="subtitle">🔑 Secure Portal Login</ThemedText>
      <Link href="/" style={styles.link}>
        <ThemedText type="linkPrimary">Bypass to Dashboard (Home) →</ThemedText>
      </Link>
      <Link href="/forget" style={styles.link}>
        <ThemedText type="linkPrimary">Forgot Password?</ThemedText>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
  link: { marginTop: 10 }
});