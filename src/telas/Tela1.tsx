// Tela1.tsx - Login Corrigido com Caminho Certo
import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, StatusBar, ToastAndroid } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { signInWithEmailAndPassword } from "firebase/auth";
// @ts-ignore
import { auth } from "../assets/firebase";

export default function Tela1({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  function entrarNoApp() {
    if (email === "" || senha === "") {
      ToastAndroid.show("❌ Preencha todos os campos!", ToastAndroid.SHORT);
      return;
    }

    signInWithEmailAndPassword(auth, email, senha)
      .then(() => {
        ToastAndroid.show("💥 Autenticado com sucesso!", ToastAndroid.LONG);
        navigation.navigate('Tela2');
      })
      .catch((error) => {
        if (error.code === 'auth/invalid-email') {
          ToastAndroid.show("❌ Formato de e-mail inválido!", ToastAndroid.LONG);
        } else if (error.code === 'auth/invalid-credential' || error.code === 'auth/wrong-password' || error.code === 'auth/user-not-found') {
          ToastAndroid.show("❌ E-mail ou senha incorreta!", ToastAndroid.LONG);
        } else {
          ToastAndroid.show("❌ Falha ao entrar. Verifique os dados!", ToastAndroid.LONG);
        }
      });
  }

  return (
    <LinearGradient colors={['#0288d1', '#005b9f', '#013a63']} style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.logoContainer}>
        <View style={styles.iconeLogo}>
          <View style={[styles.barraIcone, { height: 35, backgroundColor: '#7cb342' }]} />
          <View style={[styles.barraIcone, { height: 50, backgroundColor: '#ffffff' }]} />
          <View style={[styles.barraIcone, { height: 40, backgroundColor: '#7cb342' }]} />
        </View>
        <Text style={styles.textoLogo}>FitLife</Text>
      </View>

      <View style={styles.formContainer}>
        <TextInput 
          style={styles.input} 
          placeholder="E-mail" 
          placeholderTextColor="#ddd"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <TextInput 
          style={styles.input} 
          placeholder="Senha" 
          placeholderTextColor="#ddd"
          secureTextEntry
          value={senha}
          onChangeText={setSenha}
        />

        <TouchableOpacity style={styles.botao} onPress={entrarNoApp}>
          <Text style={styles.textoBotao}>ENTRAR</Text>
        </TouchableOpacity>

        <View style={styles.linksContainer}>
          <TouchableOpacity onPress={() => navigation.navigate('Tela6')}>
            <Text style={styles.linkTexto}>Criar Nova Conta</Text>
          </TouchableOpacity>
          
          <TouchableOpacity onPress={() => navigation.navigate('Tela7')}>
            <Text style={styles.linkTexto}>Esqueceu a senha?</Text>
          </TouchableOpacity>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', paddingHorizontal: 30 },
  logoContainer: { alignItems: 'center', marginBottom: 40 },
  iconeLogo: { flexDirection: 'row', alignItems: 'flex-end', height: 60, marginBottom: 10 },
  barraIcone: { width: 10, marginHorizontal: 3, borderRadius: 5 },
  textoLogo: { color: '#ffffff', fontSize: 32, fontWeight: 'bold', letterSpacing: 1 },
  formContainer: { width: '100%' },
  input: { backgroundColor: 'rgba(255,255,255,0.2)', color: '#fff', padding: 15, borderRadius: 8, marginBottom: 15, fontSize: 16 },
  botao: { backgroundColor: '#7cb342', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  textoBotao: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  linksContainer: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 25, paddingHorizontal: 5 },
  linkTexto: { color: '#ffffff', fontSize: 14, fontWeight: '500', textDecorationLine: 'underline' }
});
