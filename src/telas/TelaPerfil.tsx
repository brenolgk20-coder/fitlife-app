import React, { useState, useCallback } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Share, Alert, ToastAndroid } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { FontAwesome5 } from "@expo/vector-icons";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function TelaPerfil({ navigation }: any) {
  const [nome, setNome] = useState("Usuário");
  const [peso, setPeso] = useState("--");
  const [altura, setAltura] = useState("--");

  useFocusEffect(
    useCallback(() => {
      const carregarDados = async () => {
        try {
          const email = await AsyncStorage.getItem("@fitlife:usuario_atual");
          if (email) {
            const nomeSalvo = await AsyncStorage.getItem(`@fitlife:nome:${email}`);
            const pesoSalvo = await AsyncStorage.getItem(`@fitlife:peso:${email}`);
            const alturaSalvo = await AsyncStorage.getItem(`@fitlife:altura:${email}`);

            setNome(nomeSalvo || "Usuário Novo");
            setPeso(pesoSalvo || "--");
            setAltura(alturaSalvo || "--");
          }
        } catch (error) {
          console.log("Erro ao carregar dados do perfil", error);
        }
      };
      carregarDados();
    }, [])
  );

  const handleCompartilharDados = async () => {
    try {
      await Share.share({
        message: `Minhas métricas atuais no FitLife: 💪\nNome: ${nome}\nPeso: ${peso} kg\nAltura: ${altura} cm\n\nFocado nos resultados! 🔥`,
      });
    } catch (error: any) {
      Alert.alert("Erro", error.message);
    }
  };

  const handleSairDoApp = () => {
    signOut(auth)
      .then(async () => {
        
        await AsyncStorage.removeItem("@fitlife:usuario_atual");
        ToastAndroid.show("👋 Sessão encerrada com sucesso!", ToastAndroid.SHORT);
        navigation.reset({ index: 0, routes: [{ name: "Tela1" }] });
      })
      .catch(() => {
        Alert.alert("Erro ao sair", "Não foi possível desconectar.");
      });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <View style={styles.headerEsquerdo}>
          <TouchableOpacity style={styles.botaoVoltar} onPress={() => navigation.goBack()}>
            <FontAwesome5 name="arrow-left" size={20} color="#ffffff" />
          </TouchableOpacity>
          <Text style={styles.headerTitulo}>Meu Perfil</Text>
        </View>
        <TouchableOpacity style={styles.botaoCompartilhar} onPress={handleCompartilharDados}>
          <FontAwesome5 name="share-alt" size={20} color="#ffffff" />
        </TouchableOpacity>
      </View>

      <View style={styles.avatarContainer}>
        <FontAwesome5 name="user-circle" size={100} color="#0047ab" />
        <Text style={styles.nomeTexto}>{nome}</Text>
      </View>

      <View style={styles.infoContainer}>
        <View style={styles.infoBox}>
          <Text style={styles.infoLabel}>Peso Atual</Text>
          <Text style={styles.infoValor}>{peso} kg</Text>
        </View>
        <View style={styles.infoBox}>
          <Text style={styles.infoLabel}>Altura</Text>
          <Text style={styles.infoValor}>{altura} cm</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.botaoSair} onPress={handleSairDoApp}>
        <FontAwesome5 name="sign-out-alt" size={18} color="#ffffff" style={{ marginRight: 10 }} />
        <Text style={styles.textoBotaoSair}>LOGOUT / SAIR DA CONTA</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8fafc" },
  contentContainer: { paddingBottom: 30 },
  header: { backgroundColor: "#005dc2", paddingTop: 50, paddingBottom: 25, paddingHorizontal: 20, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  headerEsquerdo: { flexDirection: "row", alignItems: "center" },
  botaoVoltar: { marginRight: 15 },
  headerTitulo: { fontSize: 24, fontWeight: "bold", color: "#ffffff" },
  botaoCompartilhar: { padding: 8 },
  avatarContainer: { alignItems: "center", marginTop: 30, marginBottom: 30 },
  nomeTexto: { fontSize: 24, fontWeight: "bold", color: "#1e293b", marginTop: 15 },
  infoContainer: { flexDirection: "row", justifyContent: "space-between", paddingHorizontal: 20, gap: 15, marginBottom: 35 },
  infoBox: { flex: 1, backgroundColor: "#ffffff", borderRadius: 8, padding: 20, alignItems: "center", elevation: 2 },
  infoLabel: { fontSize: 14, color: "#64748b", marginBottom: 5 },
  infoValor: { fontSize: 20, fontWeight: "bold", color: "#1e293b" },
  botaoSair: { backgroundColor: "#ef4444", height: 55, borderRadius: 8, flexDirection: "row", justifyContent: "center", alignItems: "center", marginHorizontal: 20, elevation: 2 },
  textoBotaoSair: { color: "#ffffff", fontSize: 15, fontWeight: "bold" }
});
