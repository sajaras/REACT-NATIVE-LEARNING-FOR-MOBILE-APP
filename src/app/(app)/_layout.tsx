// src/app/(app)/_layout.tsx
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Slot, useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  View
} from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SIDEBAR_WIDTH = SCREEN_WIDTH * 0.75; // Sidebar takes 75% of screen width

export default function AppLayoutWithSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const slideAnim = useRef(new Animated.Value(-SIDEBAR_WIDTH)).current; // Start hidden off-screen
  const router = useRouter();

  const toggleSidebar = () => {
    const toValue = isOpen ? -SIDEBAR_WIDTH : 0;
    
    Animated.timing(slideAnim, {
      toValue,
      duration: 250,
      useNativeDriver: true, // Smoother hardware accelerated animations
    }).start();

    setIsOpen(!isOpen);
  };

  const navigateTo = (path: string) => {
    toggleSidebar(); // Close sidebar on click
    router.push(path);
  };

  return (
    <ThemedView style={styles.container}>
      
      {/* GLOBAL HEADER BAR FOR ALL (APP) SCREENS */}
      <SafeAreaView style={styles.headerBar}>
        <TouchableOpacity style={styles.menuButton} onPress={toggleSidebar}>
          <ThemedText style={styles.menuIcon}>{isOpen ? '✕' : '☰'}</ThemedText>
        </TouchableOpacity>
        <ThemedText type="defaultSemiBold">Workspace Workspace</ThemedText>
        <View style={styles.placeholder} />
      </SafeAreaView>

      {/* ACTIVE PAGE SLOT (Renders whatever page you are on, e.g., /home, /items) */}
      <View style={styles.contentWindow}>
        <Slot />
      </View>

      {/* DIM BACKGROUND OVERLAY WHEN SIDEBAR IS OPEN */}
      {isOpen && (
        <TouchableOpacity 
          activeOpacity={1} 
          style={styles.overlay} 
          onPress={toggleSidebar} 
        />
      )}

      {/* ANIMATED SLIDING SIDEBAR DRAWER PANEL */}
      <Animated.View style={[styles.sidebar, { transform: [{ translateX: slideAnim }] }]}>
        <SafeAreaView style={styles.sidebarContent}>
          <ThemedText type="subtitle" style={styles.sidebarTitle}>Navigation Menu</ThemedText>
          
          <View style={styles.navLinks}>
            <TouchableOpacity style={styles.navItem} onPress={() => navigateTo('/home')}>
              <ThemedText style={styles.navText}>🏠 Main Dashboard Home</ThemedText>
            </TouchableOpacity>

            <TouchableOpacity style={styles.navItem} onPress={() => navigateTo('/items')}>
              <ThemedText style={styles.navText}>📊 View Table Data Collection</ThemedText>
            </TouchableOpacity>

            <TouchableOpacity style={styles.navItem} onPress={() => navigateTo('/profile')}>
              <ThemedText style={styles.navText}>👤 User Profile Settings</ThemedText>
            </TouchableOpacity>
          </View>

          {/* Sits at the bottom of sidebar panel drawer */}
          <View style={styles.footer}>
            <TouchableOpacity style={styles.logoutButton} onPress={() => navigateTo('/login')}>
              <ThemedText style={styles.logoutText}>🚪 Log Out Session</ThemedText>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </Animated.View>

    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderColor: '#E0E1E6',
    backgroundColor: '#FFFFFF',
  },
  menuButton: {
    padding: 8,
  },
  menuIcon: {
    fontSize: 24,
  },
  placeholder: {
    width: 40, // Keeps header title perfectly centered
  },
  contentWindow: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    zIndex: 10,
  },
  sidebar: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    width: SIDEBAR_WIDTH,
    backgroundColor: '#F8F9FA',
    zIndex: 20,
    borderRightWidth: 1,
    borderColor: '#E1E2E5',
    boxShadow: '4px 0px 12px rgba(0,0,0,0.08)', // Adds smooth styling depth shadow
  },
  sidebarContent: {
    flex: 1,
    padding: 24,
  },
  sidebarTitle: {
    marginBottom: 32,
    marginTop: 20,
  },
  navLinks: {
    gap: 8,
    flex: 1,
  },
  navItem: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EBEBF0',
  },
  navText: {
    fontSize: 16,
    fontWeight: '500',
  },
  footer: {
    marginTop: 'auto',
    marginBottom: 20,
  },
  logoutButton: {
    backgroundColor: '#FEECEC',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  logoutText: {
    color: '#D93838',
    fontWeight: '600',
  },
});