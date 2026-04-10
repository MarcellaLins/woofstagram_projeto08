import React, { useState, useEffect } from 'react';
import LoginScreen from './src/screens/LoginScreen';
import CadastroScreen from './src/screens/CadastroScreen';
import HomeScreen from './src/screens/HomeScreen';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [tela, setTela] = useState('login');
  const [pets, setPets] = useState([]);
  const [email, setEmail] = useState(null);

  useEffect(() => {
    async function carregar() {
      const dadosPets = await AsyncStorage.getItem('pets');
      const emailSalvo = await AsyncStorage.getItem('email');

      if (dadosPets) setPets(JSON.parse(dadosPets));

      // 🔥 NÃO entra direto na home automaticamente
      if (emailSalvo && dadosPets) {
        setEmail(emailSalvo);
        setTela('home');
      } else {
        setTela('login');
      }
    }

    carregar();
  }, []);


  useEffect(() => {
    AsyncStorage.setItem('pets', JSON.stringify(pets));
  }, [pets]);


  const login = async (emailDigitado) => {
    if (!emailDigitado) {
      alert('Digite um email!');
      return;
    }

    await AsyncStorage.setItem('email', emailDigitado);
    setEmail(emailDigitado);
    setTela('home');
  };

  
  const cadastrarPet = (pet) => {
    setPets((prev) => {
      const jaExiste = prev.some(
        (p) => p.nomePet.toLowerCase() === pet.nomePet.toLowerCase()
      );

      if (jaExiste) {
        alert('Esse pet já foi cadastrado!');
        return prev;
      }

      return [...prev, pet];
    });
  };

  return tela === 'login' ? (
    <LoginScreen
      onLogin={login}
      irParaCadastro={() => setTela('cadastro')}
    />
  ) : tela === 'cadastro' ? (
    <CadastroScreen
      onCadastrar={cadastrarPet}
      voltar={() => setTela('login')}
    />
  ) : (
    <HomeScreen
      pets={pets}
      setPets={setPets}
      sair={async () => {
        await AsyncStorage.removeItem('email');
        setTela('login');
      }}
    />
  );
}