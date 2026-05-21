// src/app/index.tsx
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

export default function MainLandingApp() {
  return (
    <ThemedView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <ThemedText type="title">My Dashboard</ThemedText>
          <ThemedText themeColor="textSecondary">Welcome back to your workspace!</ThemedText>
        </View>

        {/* SECTION 1: Core Application Views (app) */}
        <View style={styles.section}>
          <ThemedText type="defaultSemiBold" style={styles.sectionTitle}>
            📱 Main Application System (app)
          </ThemedText>
          <View style={styles.menuContainer}>
            {/* If your main home screen inside (app) is named index.tsx or home.tsx */}
            <Link href="/home" style={styles.linkButton}>
              <ThemedText type="linkPrimary" style={styles.linkText}>
                🏠 Go to Main App Home →
              </ThemedText>
            </Link>

            <Link href="/items" style={styles.linkButton}>
              <ThemedText type="linkPrimary" style={styles.linkText}>
                📊 View Table Data Collection →
              </ThemedText>
            </Link>
          </View>
        </View>

        {/* SECTION 2: Security & Session Gateways (auth) */}
        <View style={styles.section}>
          <ThemedText type="defaultSemiBold" style={styles.sectionTitle}>
            🔐 Security Gateways (auth)
          </ThemedText>
          <View style={styles.menuContainer}>
            <Link href="/login" style={styles.linkButton}>
              <ThemedText type="linkPrimary" style={styles.linkText}>
                🔑 Open User Sign In Screen →
              </ThemedText>
            </Link>

            {/* Legacy Diagnostic Route */}
            <Link href="/test" style={styles.linkButton}>
              <ThemedText type="linkPrimary" style={styles.linkText}>
                ⚙️ Run API Connection Diagnostic →
              </ThemedText>
            </Link>
          </View>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    paddingHorizontal: 24,
  },
  header: {
    marginTop: 60,
    gap: 4,
    marginBottom: 24,
  },
  section: {
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 14,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
    opacity: 0.7,
  },
  menuContainer: {
    gap: 12,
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