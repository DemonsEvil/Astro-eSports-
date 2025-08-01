import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { players } from '../playerData';

export default function PlayerScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        data={players}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.ign}>{item.ign}</Text>
            <Text style={styles.role}>Role: {item.role}</Text>
            <Text style={styles.stats}>Wins: {item.wins} | K/D: {item.kd}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111', padding: 10 },
  card: { backgroundColor: '#222', padding: 15, marginVertical: 8, borderRadius: 10 },
  ign: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  role: { color: '#ccc' },
  stats: { color: '#aaa' },
});