import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { FontAwesome5, MaterialCommunityIcons } from "@expo/vector-icons";

export default function Tela4({ navigation }: any) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      
      <View style={styles.header}>
        <TouchableOpacity style={styles.botaoVoltar} onPress={() => navigation.goBack()}>
          <FontAwesome5 name="arrow-left" size={20} color="#ffffff" />
        </TouchableOpacity>
        <Text style={styles.headerTitulo}>Meu Progresso</Text>
      </View>

     
      <View style={styles.cardProgresso}>
        <MaterialCommunityIcons name="trending-up" size={40} color="#7cb342" />
        <Text style={styles.tituloMeta}>Meta de Peso Coletada</Text>
        <Text style={styles.statusMeta}>Você eliminou 2.5 kg este mês! 🎉</Text>
      </View>

     
      <TouchableOpacity 
        style={styles.botaoDieta}
        onPress={() => navigation.navigate("TelaDieta")}
      >
        <MaterialCommunityIcons name="food-apple" size={24} color="#ffffff" style={{ marginRight: 10 }} />
        <Text style={styles.textoBotaoDieta}>VER DIETA RELACIONADA</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8fafc" },
  contentContainer: { paddingBottom: 30 },
  header: { backgroundColor: "#005dc2", paddingTop: 50, paddingBottom: 25, paddingHorizontal: 20, flexDirection: "row", alignItems: "center" },
  botaoVoltar: { marginRight: 15 },
  headerTitulo: { fontSize: 24, fontWeight: "bold", color: "#ffffff" },
  cardProgresso: { backgroundColor: "#ffffff", borderRadius: 8, padding: 20, margin: 20, alignItems: "center", elevation: 2 },
  tituloMeta: { fontSize: 18, fontWeight: "bold", color: "#1e293b", marginTop: 10 },
  statusMeta: { fontSize: 14, color: "#64748b", marginTop: 5, textAlign: "center" },
  botaoDieta: { backgroundColor: "#0047ab", flexDirection: "row", height: 55, borderRadius: 8, justifyContent: "center", alignItems: "center", marginHorizontal: 20, marginTop: 10, elevation: 2 },
  textoBotaoDieta: { color: "#ffffff", fontSize: 16, fontWeight: "bold" }
});
