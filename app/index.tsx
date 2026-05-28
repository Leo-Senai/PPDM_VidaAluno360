import { useState } from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';



import { router } from 'expo-router';
import api from '../src/api/api';
import type { Usuario } from '../src/types/Usuario';

export default function Login() {

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  async function entrar() {
    if(email.trim() === '' || senha.trim() === '') {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }

    const usuario: Usuario = {
      email: email,
      senha: senha
    }

    try {
      const response = await api.post('/usuario/login', usuario);
       Alert.alert('Resposta', response.data);

       if(response.data === 'Login bem-sucedido') {
      const responseUsuario = await api.get(`/usuario/email/${email}`);

      router.push({
        pathname: "/logado" as any,
        params: {
          usuario: responseUsuario.data.nome,
          email: responseUsuario.data.email
        }
      })
    }
    } catch (error) {
      Alert.alert('Erro', 'Ocorreu um erro ao tentar entrar');
    }
  }

  return (
    <View style={styles.container}>
     
      <Text style={styles.title}>
        Bem-vindo
        </Text>

    <Text style={styles.subtitle}>
      Faça login para continuar
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />
      
      <TextInput
        style={styles.input}
        placeholder="Senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />

      <TouchableOpacity style={styles.button}
       onPress={entrar}
       >
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>

        <TouchableOpacity
        style={styles.textoBotaoSecundario}
        onPress={() => router.push('/cadastro')}
        >
          <Text style={styles.textoBotaoSecundario}>
            Criar Conta
          </Text>
        </TouchableOpacity>

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 18,
    color: '#666',
    marginBottom: 20,
    textAlign: 'center',
  },
  
  input: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    fontSize: 16,
  },
  
  button: {
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 8,
    marginTop: 10
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },

  textoBotaoSecundario: {
   marginTop: 20,
    color: '#007bff',
    fontSize: 16,
    textAlign: 'center',
  }
})