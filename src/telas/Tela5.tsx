import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ToastAndroid, ScrollView,ActivityIndicator
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Tela5({ navigation }: any) {
  const [nome, setNome] = useState("");
  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    carregarDadosPerfil();
  }, []);

  const carregarDadosPerfil = async () => {
    try {
      const email = await AsyncStorage.getItem("@fitlife:usuario_atual");
      if (email) {
        const nomeSalvo = await AsyncStorage.getItem(`@fitlife:nome:${email}`);
        const pesoSalvo = await AsyncStorage.getItem(`@fitlife:peso:${email}`);
        const alturaSalvo = await AsyncStorage.getItem(`@fitlife:altura:${email}`);

        setNome(nomeSalvo || "");
        setPeso(pesoSalvo || "");
        setAltura(alturaSalvo || "");
      }
    } catch (error) {
      ToastAndroid.show("❌ Erro ao carregar dados", ToastAndroid.SHORT);
    } finally {
      setCarregando(false);
    }
  };

  const handleSalvarPerfil = async () => {
    if (nome === "" || peso === "" || altura === "") {
      ToastAndroid.show("❌ Preencha todos os campos!", ToastAndroid.SHORT);
      return;
    }

    try {
      const email = await AsyncStorage.getItem("@fitlife:usuario_atual");
      if (email) {
        
        await AsyncStorage.setItem(`@fitlife:nome:${email}`, nome);
        await AsyncStorage.setItem(`@fitlife:peso:${email}`, peso);
        await AsyncStorage.setItem(`@fitlife:altura:${email}`, altura);

        ToastAndroid.show("✅ Configurações salvas com sucesso!", ToastAndroid.SHORT);
        navigation.goBack();
      }
    } catch (error) {
      ToastAndroid.show("❌ Erro ao salvar as alterações", ToastAndroid.SHORT);
    }
  };

  if (carregando) {
    return (
      <View style={[styles.container, styles.centro]}>
        <ActivityIndicator size="large" color="#005dc2" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Text style={styles.headerTitulo}>Editar Perfil</Text>
      </View>

      <View style={styles.formContainer}>
        <Text style={styles.label}>Nome Completo</Text>
        <TextInput style={styles.input} value={nome} onChangeText={setNome} placeholder="Digite seu nome" />

        <Text style={styles.label}>Peso Atual (kg)</Text>
        <TextInput style={styles.input} value={peso} onChangeText={setPeso} placeholder="Ex: 75" keyboardType="numeric" />

        <Text style={styles.label}>Altura (cm)</Text>
        <TextInput style={styles.input} value={altura} onChangeText={setAltura} placeholder="Ex: 170" keyboardType="numeric" />

        <TouchableOpacity style={styles.botaoSalvar} onPress={handleSalvarPerfil}>
          <Text style={styles.textoBotao}>SALVAR ALTERAÇÕES</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8fafc" },
  contentContainer: { paddingBottom: 30 },
  centro: { justifyContent: "center", alignItems: "center" },
  header: { backgroundColor: "#005dc2", paddingTop: 50, paddingBottom: 25, paddingHorizontal: 20, marginBottom: 20 },
  headerTitulo: { fontSize: 24, fontWeight: "bold", color: "#ffffff" },
  formContainer: { paddingHorizontal: 20 },
  label: { fontSize: 14, fontWeight: "600", color: "#475569", marginBottom: 6 },
  input: { backgroundColor: "#ffffff", borderWidth: 1, borderColor: "#cbd5e1", borderRadius: 8, height: 50, paddingHorizontal: 15, fontSize: 16, color: "#1e293b", marginBottom: 20 },
  botaoSalvar: { backgroundColor: "#7cb342", height: 55, borderRadius: 8, justifyContent: "center", alignItems: "center", marginTop: 10 },
  textoBotao: { color: "#ffffff", fontSize: 16, fontWeight: "bold", letterSpacing: 1 }
});
