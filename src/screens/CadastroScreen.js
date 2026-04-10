import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View, TouchableOpacity, Alert, Image } from 'react-native';
import { Formik } from 'formik';
import InputWithLabel from '../components/InputWithLabel';
import * as ImagePicker from 'expo-image-picker';

export default function CadastroScreen({ onCadastrar, onLogin }) {
  const [imagem, setImagem] = useState(null);

  const escolherImagem = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setImagem(result.assets[0].uri);
    }
  };

  return (
    <Formik
      initialValues={{
        email: '',
        senha: '',
        confirmarSenha: '',
        nomePet: '',
        raca: '',
        brinquedo: '',
      }}
     onSubmit={(values) => {
  if (values.senha !== values.confirmarSenha) {
    Alert.alert('Erro', 'Senhas não coincidem');
    return;
  }

 
  onCadastrar({
    nomePet: values.nomePet,
    raca: values.raca,
    brinquedo: values.brinquedo,
    avatar: imagem,
  });

  voltar();
}}
    >
      {({ handleChange, handleSubmit, values }) => (
        <ScrollView contentContainerStyle={styles.container}>

          <Text style={styles.title}>Woofstagram 🐾</Text>

          <View style={styles.card}>

            <InputWithLabel label="Email" value={values.email} onChangeText={handleChange('email')} />
            <InputWithLabel label="Senha" secureTextEntry value={values.senha} onChangeText={handleChange('senha')} />
            <InputWithLabel label="Confirmar Senha" secureTextEntry value={values.confirmarSenha} onChangeText={handleChange('confirmarSenha')} />
            <InputWithLabel label="Nome do Pet" value={values.nomePet} onChangeText={handleChange('nomePet')} />
            <InputWithLabel label="Raça" value={values.raca} onChangeText={handleChange('raca')} />
            <InputWithLabel label="Brinquedo favorito" value={values.brinquedo} onChangeText={handleChange('brinquedo')} />

            <TouchableOpacity style={styles.imageButton} onPress={escolherImagem}>
              <Text>{imagem ? 'Trocar imagem' : 'Selecionar imagem'}</Text>
            </TouchableOpacity>

            {imagem && <Image source={{ uri: imagem }} style={styles.preview} />}

            <TouchableOpacity style={styles.button} onPress={handleSubmit}>
              <Text style={styles.buttonText}>Entrar</Text>
            </TouchableOpacity>

          </View>
        </ScrollView>
      )}
    </Formik>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#f5f6fa', flexGrow: 1 },
  title: { fontSize: 28, textAlign: 'center', color: '#6c5ce7' },
  card: { backgroundColor: '#fff', padding: 20, borderRadius: 20 },
  button: { backgroundColor: '#6c5ce7', padding: 15, borderRadius: 12, marginTop: 10 },
  buttonText: { color: '#fff', textAlign: 'center' },
  imageButton: { backgroundColor: '#eee', padding: 10, borderRadius: 10, marginTop: 10 },
  preview: { width: 100, height: 100, alignSelf: 'center', marginTop: 10, borderRadius: 10 },
});