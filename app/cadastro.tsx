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

export default function Cadastro() {

    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');

    async function cadastrar() {
        if(nome.trim() === '' || 
        email.trim() === '' || 
        senha.trim() === '') {
            Alert.alert('Erro', 'Preencha todos os campos');
            return;
        }

        const usuario = {
            nome: nome,
            email: email,
            senha: senha
        }

        try {
            const response = await api.post('/usuario/cadastrar', usuario);
           
            Alert.alert('Resposta', 'Cadastro realizado com sucesso');
         
            if(response.data === 'Cadastro realizado com sucesso') {
            router.push('/');
          }
        } catch (error) {
            Alert.alert('Erro', 'Ocorreu um erro ao tentar cadastrar');
            console.log(error);
        }
    }
    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                Criar Conta
            </Text>

            <Text style={styles.subtitle}>
                Preencha os campos abaixo para criar sua conta
            </Text>

            <TextInput
                style={styles.input}
                placeholder="Nome"
                value={nome}
                onChangeText={setNome}
            />
            <TextInput
                style={styles.input}
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
            />
            <TextInput
                style={styles.input}
                placeholder="Senha"
                value={senha}
                onChangeText={setSenha}
                secureTextEntry
            />
            <TouchableOpacity 
            style={styles.button}
             onPress={cadastrar}
             >
            <Text style={styles.buttonText}>Cadastrar</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: 24,
        justifyContent: 'center'
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 8,
        textAlign: 'center'
    },
    subtitle: { 
        fontSize: 16,
        color: '#666',
        marginBottom: 32,
        textAlign: 'center'
    },
    input: {
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 8,
        marginBottom: 16,
        fontSize: 16,
        borderWidth: 1,
        borderColor: '#ddd'
    },
    button: {
        backgroundColor: '#007bff',
        padding: 16,
        borderRadius: 8,
        marginTop: 8,

    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        textAlign: 'center',
        fontWeight: 'bold'
        },

    textoBotaoSecundario: {
        marginTop: 20,
        color: '#007bff',
        fontSize: 16,
        textAlign: 'center',
        fontWeight: 'bold'
    }   
})