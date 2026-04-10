import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Formik } from 'formik';
import InputWithLabel from '../components/InputWithLabel';

export default function LoginScreen({ onLogin, irParaCadastro }) {
  return (
    <Formik
      initialValues={{ email: '', senha: '' }}
      onSubmit={(values) => {
        onLogin(values.email);
      }}
    >
      {({ handleChange, handleSubmit, values }) => (
        <View style={styles.container}>

          <Text style={styles.title}>Woofstagram 🐾</Text>

          <View style={styles.card}>
            <InputWithLabel
              label="Email"
              value={values.email}
              onChangeText={handleChange('email')}
            />

            <InputWithLabel
              label="Senha"
              secureTextEntry
              value={values.senha}
              onChangeText={handleChange('senha')}
            />

            <TouchableOpacity style={styles.button} onPress={handleSubmit}>
              <Text style={styles.buttonText}>Entrar</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={irParaCadastro}>
              <Text style={styles.link}>Cadastrar-se</Text>
            </TouchableOpacity>

          </View>
        </View>
      )}
    </Formik>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#f5f6fa' },
  title: { fontSize: 28, textAlign: 'center', color: '#6c5ce7', marginBottom: 20 },
  card: { backgroundColor: '#fff', padding: 20, borderRadius: 20 },
  button: { backgroundColor: '#6c5ce7', padding: 15, borderRadius: 12, marginTop: 10 },
  buttonText: { color: '#fff', textAlign: 'center' },
  link: { textAlign: 'center', marginTop: 10, color: '#6c5ce7' },
});