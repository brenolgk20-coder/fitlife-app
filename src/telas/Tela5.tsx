// Tela5.tsx - Tela de Dieta Alimentar
import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView } from 'react-native';

export default function Tela5({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>Minha Dieta</Text>

      <View style={styles.card}>
        <Text style={styles.refeicao}>🍳 Café da Manhã (08:00)</Text>
        <Text style={styles.alimentos}>Ovos mexidos, tapioca e café sem açúcar.</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.refeicao}>🍗 Almoço (12:30)</Text>
        <Text style={styles.alimentos}>Arroz integral, feijão, filé de frango e salada.</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.refeicao}>🍌 Lanche da Tarde (16:00)</Text>
        <Text style={styles.alimentos}>Iogurte desnatado, aveia e uma banana.</Text>
      </View>

      <TouchableOpacity style={styles.botaoVoltar} onPress={() => navigation.goBack()}>
        <Text style={styles.textoBotao}>Voltar</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff', padding: 20 },
  titulo: { fontSize: 26, fontWeight: 'bold', color: '#0d47a1', marginVertical: 20, textAlign: 'center' },
  card: { backgroundColor: '#f9f9f9', padding: 15, borderRadius: 8, marginBottom: 15, borderWidth: 1, borderColor: '#eee' },
  refeicao: { fontSize: 16, fontWeight: 'bold', color: '#0d47a1' },
  alimentos: { fontSize: 14, color: '#555', marginTop: 5 },
  botaoVoltar: { backgroundColor: '#0d47a1', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 20 },
  textoBotao: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});
