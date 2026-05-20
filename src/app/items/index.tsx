// src/app/items/index.tsx
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Stack } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, SafeAreaView, StyleSheet, View } from 'react-native';

// 1. Define our structural Type matching our state objects
interface OperationalItem {
  id: string;
  name: string;
  code: string;
  status: 'Active' | 'Pending' | 'Inactive';
}

export default function ItemsListScreen() {
  // 2. Initialize our JSON collection inside a useState hook variable
  const [items, setItems] = useState<OperationalItem[]>([
    { id: '1', name: 'Work Station Alpha', code: 'WS-A01', status: 'Active' },
    { id: '2', name: 'Control Panel Unit', code: 'CP-U02', status: 'Active' },
    { id: '3', name: 'Hydraulic Pump Sys', code: 'HP-S03', status: 'Pending' },
    { id: '4', name: 'Thermal Sensor Hub', code: 'TS-H04', status: 'Inactive' },
    { id: '5', name: 'Conveyor Belt Motor', code: 'CB-M05', status: 'Active' },
    { id: '6', name: 'Exhaust Fan Module', code: 'EF-M06', status: 'Pending' },
  ]);

  // 3. This function acts as our structural "Row Template" for each entry
  const renderRow = ({ item }: { item: OperationalItem }) => {
    const statusStyle = 
      item.status === 'Active' ? styles.statusActive :
      item.status === 'Pending' ? styles.statusPending : styles.statusInactive;

    return (
      <View style={styles.tableRow}>
        <View style={[styles.cell, { flex: 2 }]}>
          <ThemedText type="smallBold">{item.name}</ThemedText>
          <ThemedText type="code" themeColor="textSecondary">{item.code}</ThemedText>
        </View>
        <View style={[styles.cell, styles.centerCell]}>
          <View style={[styles.statusBadge, statusStyle]}>
            <ThemedText style={styles.statusText}>{item.status}</ThemedText>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeContainer}>
      {/* Configure the title header inline */}
      <Stack.Screen options={{ title: 'Operations Inventory' }} />

      <ThemedView style={styles.container}>
        {/* TABLE HEADER */}
        <View style={styles.tableHeader}>
          <View style={[styles.cell, { flex: 2 }]}>
            <ThemedText type="smallBold" themeColor="textSecondary">ITEM DETAILS</ThemedText>
          </View>
          <View style={[styles.cell, styles.centerCell]}>
            <ThemedText type="smallBold" themeColor="textSecondary">STATUS</ThemedText>
          </View>
        </View>

        {/* 4. THE MOBILE FLATLIST COMPONENT */}
        <FlatList
          data={items}                  // The JSON array variable from state
          renderItem={renderRow}         // The UI layout function for each row
          keyExtractor={item => item.id} // Unique key identifier (like key={} in web loops)
          ItemSeparatorComponent={() => <View style={styles.separator} />} // Built-in row dividers
          contentContainerStyle={styles.listContent}
        />
      </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  tableHeader: {
    flexDirection: 'row',
    paddingBottom: 12,
    borderBottomWidth: 2,
    borderBottomColor: '#E0E1E6',
    marginBottom: 8,
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 14,
    alignItems: 'center',
  },
  cell: {
    flex: 1,
    justifyContent: 'center',
  },
  centerCell: {
    alignItems: 'center',
  },
  separator: {
    height: 1,
    backgroundColor: '#F0F0F3',
  },
  listContent: {
    paddingBottom: 24,
  },
  statusBadge: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 20,
  },
  statusActive: {
    backgroundColor: '#E6F4EA',
  },
  statusPending: {
    backgroundColor: '#FEF7E0',
  },
  statusInactive: {
    backgroundColor: '#FCE8E6',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
  },
});