import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { FontAwesome5, MaterialCommunityIcons } from "@expo/vector-icons";

export default function TelaDieta({ navigation }: any) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
     
      <View style={styles.header}>
        <TouchableOpacity style={styles.botaoVoltar} onPress={() => navigation.goBack()}>
          <FontAwesome5 name="arrow-left" size={20} color="#ffffff" />
        </TouchableOpacity>
        <Text style={styles.headerTitulo}>Dieta Relacionada</Text>
      </View>

      
      <View style={styles.cardRefeicao}>
        <View style={styles.refeicaoHeader}>
          <MaterialCommunityIcons name="coffee" size={24} color="#005dc2" />
          <Text style={styles.refeicaoTitulo}>Café da Manhã</Text>
        </View>
        <Text style={styles.refeicaoTexto}>• 2 Ovos mexidos + 1 fatia de pão integral</Text>
        <Text style={styles.refeicaoTexto}>• 200ml de Café com leite desnatado</Text>
      </View>

      
      <View style={styles.cardRefeicao}>
        <View style={styles.refeicaoHeader}>
          <MaterialCommunityIcons name="food-apple" size={24} color="#005dc2" />
          <Text style={styles.refeicaoTitulo}>Almoço</Text>
        </View>
        <Text style={styles.refeicaoTexto}>• 150g de Peito de frango grelhado</Text>
        <Text style={styles.refeicaoTexto}>• 100g de Arroz integral + Salada verde</Text>
      </View>

      
      <View style={styles.cardRefeicao}>
        <View style={styles.refeicaoHeader}>
          <MaterialCommunityIcons name="food-fork-drink" size={24} color="#005dc2" />
          <Text style={styles.refeicaoTitulo}>Jantar</Text>
        </View>
        <Text style={styles.refeicaoTexto}>• 120g de Patinho moído ou Filé de Peixe</Text>
        <Text style={styles.refeicaoTexto}>• 150g de Batata doce ou Purê de batata</Text>
        <Text style={styles.refeicaoTexto}>• Legumes cozidos no vapor</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#f8fafc" 
  },
  contentContainer: { 
    paddingBottom: 30 
  },
  header: { 
    backgroundColor: "#005dc2", 
    paddingTop: 50, 
    paddingBottom: 25, 
    paddingHorizontal: 20, 
    flexDirection: "row", 
    alignItems: "center" 
  },
  botaoVoltar: { 
    marginRight: 15 
  },
  headerTitulo: { 
    fontSize: 24, 
    fontWeight: "bold", 
    color: "#ffffff" 
  },
  cardRefeicao: { 
    backgroundColor: "#ffffff", 
    borderRadius: 8, 
    padding: 16, 
    marginHorizontal: 20, 
    marginTop: 15, 
    elevation: 2 
  },
  refeicaoHeader: { 
    flexDirection: "row", 
    alignItems: "center", 
    marginBottom: 10, 
    gap: 10 
  },
  refeicaoTitulo: { 
    fontSize: 18, 
    fontWeight: "bold", 
    color: "#1e293b" 
  },
  refeicaoTexto: { 
    fontSize: 14, 
    color: "#475569", 
    marginBottom: 4 
  }
});
