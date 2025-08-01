import React from 'react';
import { View, Text, Button, StyleSheet, Image } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Image source={require('../assets/logo.png')} style={styles.logo} />
      <Text style={styles.title}>Astro eSports</Text>
      <View style={styles.btns}>
        <Button title="View Players" onPress={() => navigation.navigate('Players')} />
        <Button title="Admin Panel" onPress={() => navigation.navigate('Admin')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', alignItems: 'center', justifyContent: 'center' },
  logo: { width: 150, height: 150, marginBottom: 20 },
  title: { color: '#fff', fontSize: 28, fontWeight: 'bold', marginBottom: 30 },
  btns: { width: '60%', justifyContent: 'space-between', height: 100 },
});