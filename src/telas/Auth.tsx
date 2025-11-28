import React, { useState } from 'react';
import { View, TextInput, Text, TouchableOpacity, ActivityIndicator, Image, StyleSheet } from 'react-native';
import { signIn, signUp } from '../services/auth';
import { upsertProfile } from '../services/profile';
import stylesGeral from './estiloGeral';
import Styles from './Perfil/estilosPerfil';

export default function Auth() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit() {
    setLoading(true);
    setError(null);
    try {
      if (isRegister) {
        const { user } = await signUp(email, password);
        if (user) {
          // Salva perfil após cadastro
          await upsertProfile({
            id: user.id,
            nome,
            telefone,
          });
        }
      } else {
        await signIn(email, password);
      }
    } catch (e: any) {
      console.log(e);
      setError(e?.message ?? 'Erro ao autenticar');
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Image
          source={require('../../assets/logo.jpg')}
          style={styles.logo}
        />
        <Text style={styles.title}>
          {isRegister ? 'Criar conta' : 'Entrar'}
        </Text>
      </View>

      <View style={styles.form}>
        {isRegister && (
          <>
            <Text style={Styles.text}>Nome completo</Text>
            <TextInput
              style={Styles.input}
              value={nome}
              onChangeText={setNome}
              placeholder="Seu nome completo"
              placeholderTextColor="#888"
            />

            <Text style={Styles.text}>Telefone</Text>
            <TextInput
              style={Styles.input}
              value={telefone}
              onChangeText={setTelefone}
              placeholder="Seu telefone com DDD"
              placeholderTextColor="#888"
              keyboardType="phone-pad"
            />
          </>
        )}

        <Text style={Styles.text}>E-mail</Text>
        <TextInput
          style={Styles.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholder="seu@email.com"
          placeholderTextColor="#888"
        />

        <Text style={Styles.text}>Senha</Text>
        <TextInput
          style={Styles.input}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholder="•••••••"
          placeholderTextColor="#888"
        />
      </View>

      {error && (
        <Text style={styles.error}>{error}</Text>
      )}

      <View style={styles.buttonGroup}>
        <TouchableOpacity style={stylesGeral.botaoAudio} onPress={handleSubmit} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={stylesGeral.textoBotao}>
              {isRegister ? 'Cadastrar' : 'Entrar'}
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={stylesGeral.botaoAudio}
          onPress={() => setIsRegister((prev) => !prev)}
          disabled={loading}
        >
          <Text style={stylesGeral.textoBotao}>
            {isRegister ? 'Já tenho conta, entrar' : 'Não tenho conta, cadastrar'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050518',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    width: 160,
    height: 160,
    resizeMode: 'contain',
    marginBottom: 16,
  },
  title: {
    color: '#fff',
    fontSize: 32,
    fontFamily: 'BebasNeue_400Regular',
    textAlign: 'center',
  },
  form: {
    gap: 16,
    marginBottom: 24,
  },
  error: {
    color: '#ff6b6b',
    textAlign: 'center',
    marginBottom: 16,
    fontFamily: 'BebasNeue_400Regular',
    fontSize: 16,
  },
  buttonGroup: {
    gap: 12,
  },
});
