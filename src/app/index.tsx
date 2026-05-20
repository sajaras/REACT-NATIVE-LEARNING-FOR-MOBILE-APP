// src/app/index.tsx
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function MainLandingApp() {
  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="title">My Dashboard</ThemedText>
        <ThemedText themeColor="textSecondary">Welcome back to your workspace!</ThemedText>
      </View>

      <View style={styles.menuContainer}>
        {/* Pre-existing API Test Route link */}
        <Link href="/test" style={styles.linkButton}>
          <ThemedText type="linkPrimary" style={styles.linkText}>
            ⚙️ Go to API Test Screen →
          </ThemedText>
        </Link>

        {/* NEW LINK: Navigates straight to our new items folder! */}
        <Link href="/items" style={styles.linkButton}>
          <ThemedText type="linkPrimary" style={styles.linkText}>
            📊 View Table Data Collection →
          </ThemedText>
        </Link>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 24,
  },
  header: {
    marginTop: 40,
    gap: 4,
    marginBottom: 40,
  },
  menuContainer: {
    gap: 16,
  },
  linkButton: {
    backgroundColor: '#F0F0F3',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E1E6',
  },
  linkText: {
    fontSize: 16,
    fontWeight: '600',
  }
});