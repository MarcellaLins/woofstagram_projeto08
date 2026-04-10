import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import Title from '../components/Title';

export default function WoofPost({ image, title, description }) {
  return (
    <View style={styles.container}>

      <Image source={{ uri: image }} style={styles.image} />

      <View style={styles.content}>
        <Title>{title}</Title>

        <Text numberOfLines={2} style={styles.description}>
          {description}
        </Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 12,
    marginBottom: 12,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 12,
    flex: 1,
  },
  content: {
    flex: 2,
    marginLeft: 10,
    justifyContent: 'center',
  },
  description: {
    color: '#666',
    marginTop: 5,
  },
});