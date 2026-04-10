import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import Title from '../components/Title';

export default function WoofCard({ name, avatar }) {
  return (
    <View style={styles.card}>

      <Image
        source={
          avatar
            ? { uri: avatar }
            : require('../images/doginho.avif')
        }
        style={styles.avatar}
      />
      
      <Title style={styles.title}>{name}</Title>

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 15,
    alignItems: 'center',
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },

  title: {
    marginTop: 8,
    textAlign: 'center',
    color: '#4a6cff', // 🔵 azul bonito
    fontWeight: 'bold',
  },
});