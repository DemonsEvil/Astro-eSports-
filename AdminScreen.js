import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';

export default function AdminScreen() {
  const [ign, setIgn] = useState('');
  const [role, setRole] = useState('');
  const [wins, setWins] = useState('');
  const [kd, setKd] = useState('');

  const handleAdd = () => {
    console.log("New Player:", { ign, role, wins, kd });
    setIgn('');
    setRole('');
    setWins('');
    setKd('');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Add New Player</Text>
      <TextInput placeholder="IGN" value={ign} onChangeText={setIgn} style={styles.input} />
      <TextInput placeholder="Role" value={role} onChangeText={setRole} style={styles.input} />
      <TextInput placeholder="Wins" value={wins} onChangeText={setWins} keyboardType="numeric" style={styles.input} />
      <TextInput placeholder="K/D" value={kd} onChangeText={setKd} keyboardType="decimal-pad" style={styles.input} />
      <Button title="Add Player" onPress={handleAdd} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, color: '#fff' },
  input: { backgroundColor: '#fff', padding: 10, marginBottom: 15, borderRadius: 5 },
});