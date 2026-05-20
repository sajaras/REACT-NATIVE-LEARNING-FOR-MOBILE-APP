// src/app/index.tsx
import { ThemedText } from '@/components/themed-text';
import { Link } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function MainLandingApp() {
  return (
    <View style={styles.center}>
      <ThemedText type="subtitle" style={styles.welcomeText}>
        Hello from your clean home screen!
      </ThemedText>

      {/* Reverted back to a clean Expo Link wrapped perfectly */}
      <Link href="/test" style={styles.linkContainer}>
        <ThemedText type="linkPrimary" style={styles.linkText}>
          Go to Test Page →
        </ThemedText>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center',
    backgroundColor: '#fff'
  },
  welcomeText: {
    marginBottom: 20,
    textAlign: 'center',
  },
  linkContainer: {
    padding: 10,
  },
  linkText: {
    fontSize: 18,
    fontWeight: 'bold',
  }
});