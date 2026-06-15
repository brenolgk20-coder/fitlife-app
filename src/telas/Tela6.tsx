// src/telas/Tela6.tsx
import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ToastAndroid } from "react-native";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../assets/firebase";


export default function Tela6({ navigation }: any) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleCadastro = () => {
    if (email === "" || senha === "") {
      ToastAndroid.show("❌ Preencha todos os campos!", ToastAndroid.SHORT);
      return;
    }

    if (!email.includes("@")) {
      ToastAndroid.show("❌ Formato de e-mail inválido!", ToastAndroid.SHORT);
      return;
    }

    if (senha.length < 6) {
      ToastAndroid.show("❌ A senha precisa ter pelo menos 6 dígitos!", ToastAndroid.SHORT);
      return;
    }

    createUserWithEmailAndPassword(auth, email, senha)
      .then(() => {
        ToastAndroid.show("✅ Conta criada com sucesso!", ToastAndroid.LONG);
        navigation.goBack();
      })
      .catch((error) => {
        ToastAndroid.show(`❌ Erro: ${error.message}`, ToastAndroid.LONG);
      });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Criar Conta</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu email"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Digite sua senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />
      <TouchableOpacity style={styles.botao} onPress={handleCadastro}>
        <Text style={styles.textoBotao}>Cadastrar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20, backgroundColor: "#fff" },
  titulo: { fontSize: 26, fontWeight: "bold", marginBottom: 20, color: "#0d47a1" },
  input: { width: "100%", borderWidth: 1, borderColor: "#ccc", padding: 12, marginBottom: 15, borderRadius: 8 },
  botao: { backgroundColor: "#0d47a1", padding: 15, borderRadius: 8, width: "100%", alignItems: "center" },
  textoBotao: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});
