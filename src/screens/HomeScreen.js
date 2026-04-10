import React, { useState } from 'react';
import { ScrollView, StyleSheet, View, TouchableOpacity, Text, TextInput } from 'react-native';
import Heading from '../components/Heading';
import WoofCard from '../features/WoofCard';
import WoofPost from '../features/WoofPost';

export default function HomeScreen({ pets, setPets, sair }) {
  const [editando, setEditando] = useState(null);
  const [novoNome, setNovoNome] = useState('');

  const deletarPet = (index) => {
    setPets(pets.filter((_, i) => i !== index));
  };

  const salvar = (index) => {
    const lista = [...pets];
    lista[index].nomePet = novoNome;
    setPets(lista);
    setEditando(null);
  };

  return (
    <ScrollView style={styles.container}>

      {/* 🐶 SEUS PETS */}
      <Heading>Seus Pets 🐶</Heading>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {pets.length === 0 ? (
          <Text style={{ marginTop: 10, color: '#999' }}>
            Nenhum pet cadastrado ainda 🐾
          </Text>
        ) : (
          pets.map((pet, index) => (
            <View key={index} style={{ marginRight: 12 }}>
              <WoofCard
                name={pet.nomePet}
                avatar={pet.avatar}
              />
            </View>
          ))
        )}
      </ScrollView>

      {/* 📰 POSTS (PERMANECEM) */}
      <Heading>New Woof Posts 📰</Heading>

      {POSTS.map((post, index) => (
        <WoofPost key={index} {...post} />
      ))}

      {/* ✏️ GERENCIAR PETS */}
      <Heading>Gerenciar ✏️</Heading>

      {pets.map((pet, index) => (
        <View key={index} style={styles.card}>

          <WoofCard name={pet.nomePet} avatar={pet.avatar} />

          {editando === index ? (
            <>
              <TextInput
                style={styles.input}
                value={novoNome}
                onChangeText={setNovoNome}
              />

              <TouchableOpacity onPress={() => salvar(index)}>
                <Text style={styles.save}>Salvar</Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <TouchableOpacity onPress={() => {
                setEditando(index);
                setNovoNome(pet.nomePet);
              }}>
                <Text style={styles.edit}>Editar</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => deletarPet(index)}>
                <Text style={styles.delete}>Deletar</Text>
              </TouchableOpacity>
            </>
          )}

        </View>
      ))}

      <TouchableOpacity onPress={sair}>
        <Text style={styles.logout}>Sair</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: '#f5f6fa',
  },
  card: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 12,
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    padding: 8,
    borderRadius: 10,
    marginTop: 5,
  },
  edit: { color: '#6c5ce7', marginTop: 5 },
  delete: { color: 'red', marginTop: 5 },
  save: { color: 'green', marginTop: 5 },
  logout: { textAlign: 'center', marginTop: 20, color: '#999' },
});


const POSTS = [
  {
    title: 'Passeio no parque',
    description: 'Hoje foi dia de correr e brincar muito!',
    image: 'https://images.unsplash.com/photo-1507149833265-60c372daea22',
  },
  {
    title: 'Hora do banho',
    description: 'Nem todos gostam 😅',
    image: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d',
  },
  {
    title: 'Sono da tarde',
    description: 'Depois de brincar, só descansar...',
    image: 'https://images.unsplash.com/photo-1530281700549-e82e7bf110d6',
  },
];