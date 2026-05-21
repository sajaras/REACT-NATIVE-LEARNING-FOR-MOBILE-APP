// app/test/index.tsx
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function DataComponent() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos/1')
      .then(res => res.json())
      .then(json => setData(json.title));
  }, []);

  return (
    <View style={styles.center}>
      <Text style={styles.title}>🎉 Test Page Loaded Man!</Text>
      <Text style={styles.body}>
        {data ? `Data: ${data}` : 'Loading...'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center',
    backgroundColor: '#f8f9fa' 
  },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  body: { fontSize: 16, color: '#666' }
});