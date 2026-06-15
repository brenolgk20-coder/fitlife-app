import React, { useState, useCallback } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView,Share,Alert,ToastAndroid
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { FontAwesome5, MaterialCommunityIcons, Ionicons } from "@expo/vector-icons";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Tela2({ navigation }: any) {
  const [nomeUsuario, setNomeUsuario] = useState("Usuário");

  useFocusEffect(
    useCallback(() => {
           const obterNomeSalvo = async () => {
        try {
          const email = await AsyncStorage.getItem("@fitlife:usuario_atual");
          if (email) {
            const nomeSalvo = await AsyncStorage.getItem(`@fitlife:nome:${email}`);
            setNomeUsuario(nomeSalvo || "Usuário Novo");
          }
        } catch (error) {
          console.log("Erro ao buscar o nome do perfil:", error);
        }
      };


      obterNomeSalvo();
    }, [])
  );

  const handleCompartilharPerfil = async () => {
    try {
      await Share.share({
        message: `Confira o meu perfil no FitLife! Acompanhe meus treinos e evolução diária. Atenciosamente, ${nomeUsuario} 💪🔥`,
      });
    } catch (error: any) {
      Alert.alert("Erro", error.message);
    }
  };

  const handleSairDoApp = () => {
    signOut(auth)
      .then(() => {
        ToastAndroid.show("👋 Sessão encerrada com sucesso!", ToastAndroid.SHORT);
        navigation.reset({
          index: 0,
          routes: [{ name: "Tela1" }],
        });
      })
      .catch((error) => {
        Alert.alert("Erro ao sair", "Não foi possível desconectar. Tente novamente.");
      });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
 
      <View style={styles.headerRow}>
        <Text style={styles.saudacao}>Olá, {nomeUsuario}!</Text>
        
        <View style={styles.botoesTopoContainer}>
          <TouchableOpacity style={styles.botaoTopoCompartilhar} onPress={handleCompartilharPerfil}>
            <FontAwesome5 name="share-alt" size={18} color="#0047ab" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.botaoTopoAcao} onPress={handleSairDoApp}>
            <FontAwesome5 name="sign-out-alt" size={18} color="#ef4444" />
          </TouchableOpacity>
        </View>
      </View>
      
      
      <View style={styles.linhaDivisoria} />

      <Text style={styles.secaoTitulo}>Resumo da Semana</Text>
      <View style={styles.cardsRow}>
        <View style={[styles.cardResumo, { backgroundColor: "#5cb0ff" }]}>
          <Text style={styles.cardValor}>5</Text>
          <Text style={styles.cardLabelBold}>Treinos</Text>
          <Text style={styles.cardLabelSub}>Est Semana</Text>
        </View>

        <View style={[styles.cardResumo, { backgroundColor: "#d1d5db" }]}>
          <Text style={[styles.cardValor, { color: "#1f2937" }]}>1800</Text>
          <Text style={[styles.cardLabelBold, { color: "#4b5563" }]}>kcal</Text>
          <Text style={[styles.cardLabelBold, { color: "#1f2937" }]}>Calorias</Text>
          <Text style={[styles.cardLabelSub, { color: "#6b7280" }]}>Queimadas</Text>
        </View>

        <View style={[styles.cardResumo, { backgroundColor: "#f59e0b" }]}>
          <Text style={styles.cardValor}>3h 20m</Text>
          <Text style={styles.cardLabelBold}>Tempo</Text>
          <Text style={styles.cardLabelSub}>Total de Treino</Text>
        </View>
      </View>

      <View style={styles.gridMenu}>
        <TouchableOpacity style={styles.botaoMenu} onPress={() => navigation.navigate("Tela3")}>
          <FontAwesome5 name="dumbbell" size={28} color="#ffffff" />
          <Text style={styles.textoBotaoMenu}>Treinos</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoMenu} onPress={() => navigation.navigate("Tela4")}>
          <MaterialCommunityIcons name="chart-bar" size={32} color="#ffffff" />
          <Text style={styles.textoBotaoMenu}>Progresso</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoMenu} onPress={() => navigation.navigate("Tela5")}>
          <Ionicons name="settings-sharp" size={30} color="#ffffff" />
          <Text style={styles.textoBotaoMenu}>Configurações</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity 
        style={styles.botaoPerfil}
        onPress={() => navigation.navigate("TelaPerfil")}
      >
        <FontAwesome5 name="user-circle" size={20} color="#ffffff" style={styles.iconePerfil} />
        <Text style={styles.textoBotaoPerfil}>Ver Meu Perfil</Text>
      </TouchableOpacity>

      <View style={styles.decoracaoContainer}>
        <View style={styles.linhaDecorativaEspelhada} />
        <View style={styles.iconesAcademiaRow}>
          <FontAwesome5 name="fire" size={22} color="#cbd5e1" />
          <FontAwesome5 name="dumbbell" size={34} color="#94a3b8" style={styles.iconeCentral} />
          <FontAwesome5 name="heartbeat" size={22} color="#cbd5e1" />
        </View>
        <Text style={styles.fraseMotivacional}>NÃO PARE ATÉ SE ORGULHAR</Text>
        <View style={styles.linhaDecorativaEspelhada} />
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 40,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  saudacao: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#0047ab",
    flex: 1,
  },
  botoesTopoContainer: {
    flexDirection: "row",
    gap: 10,
  },
  botaoTopoCompartilhar: {
    padding: 10,
    backgroundColor: "#e2e8f0",
    borderRadius: 50,
    width: 44,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
  },
  botaoTopoAcao: {
    padding: 10,
    backgroundColor: "#fee2e2",
    borderRadius: 50,
    width: 44,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
  },
  linhaDivisoria: {
    height: 1,
    backgroundColor: "#e2e8f0",
    marginBottom: 20,
  },
  secaoTitulo: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0047ab",
    marginBottom: 15,
  },
  cardsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
    marginBottom: 25,
  },
  cardResumo: {
    flex: 1,
    borderRadius: 8,
    padding: 12,
    minHeight: 110,
    justifyContent: "center",
    elevation: 2,
  },
  cardValor: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#ffffff",
  },
  cardLabelBold: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#ffffff",
    marginTop: 2,
  },
  cardLabelSub: {
    fontSize: 10,
    color: "#e0f2fe",
    marginTop: 1,
  },
  gridMenu: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
    marginBottom: 35,
  },
  botaoMenu: {
    flex: 1,
    backgroundColor: "#1565c0",
    aspectRatio: 1,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
    elevation: 3,
  },
  textoBotaoMenu: {
    color: "#ffffff",
    fontSize: 13,
    fontWeight: "bold",
    marginTop: 8,
    textAlign: "center",
  },
  botaoPerfil: {
    flexDirection: "row",
    backgroundColor: "#0043a4",
    height: 50,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    elevation: 2,
  },
  iconePerfil: {
    marginRight: 10,
  },
  textoBotaoPerfil: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "bold",
  },
  decoracaoContainer: {
    alignItems: "center",
    marginTop: 40,
    paddingHorizontal: 20,
  },
  iconesAcademiaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  iconeCentral: {
    marginHorizontal: 25,
  },
  fraseMotivacional: {
    fontSize: 12,
    fontWeight: "800",
    color: "#94a3b8",
    letterSpacing: 3,
    textAlign: "center",
  },
  linhaDecorativaEspelhada: {
    width: "40%",
    height: 1,
    backgroundColor: "#cbd5e1",
    marginTop: 15,
    opacity: 0.5,
  },
});
