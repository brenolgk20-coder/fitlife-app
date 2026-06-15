// Tela3.tsx - Ficha de Treinos com FlatList e Vetor
import React from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, SafeAreaView } from 'react-native';

export default function Tela3({ navigation }: any) {
  
  // PASSO 2 / SLIDE 8: LISTAR COMPONENTES CONTIDOS EM UM VETOR
  const rotinaTreino = [
    { id: '1', exercicio: 'Agachamento Livre', series: '4x12', musculo: 'Pernas' },
    { id: '2', exercicio: 'Leg Press 45', series: '3x15', musculo: 'Pernas' },
    { id: '3', exercicio: 'Supino Reto', series: '4x10', musculo: 'Peito' },
    { id: '4', exercicio: 'Desenvolvimento Ombros', series: '3x12', musculo: 'Ombros' },
    { id: '5', exercicio: 'Puxada Pulley', series: '4x12', musculo: 'Costas' },
  ];

  function voltar() {
    navigation.goBack();
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>Ficha de Treinos</Text>

      {/* COMPONENTE FLATLIST EXIGIDO PELO PROFESSOR */}
      <FlatList
        data={rotinaTreino}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.itemFicha}>
            <View>
              <Text style={styles.nomeExercicio}>{item.exercicio}</Text>
              <Text style={styles.subtxt}>{item.musculo}</Text>
            </View>
            <Text style={styles.series}>{item.series}</Text>
          </View>
        )}
      />

      <TouchableOpacity style={styles.botaoVoltar} onPress={voltar}>
        <Text style={styles.textoBotao}>Voltar ao Menu</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff', padding: 20 },
  titulo: { fontSize: 26, fontWeight: 'bold', color: '#0d47a1', marginVertical: 20, textAlign: 'center' },
  itemFicha: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#f1f8ff', padding: 16, borderRadius: 8, marginBottom: 12, borderWidth: 1, borderColor: '#d0e8ff' },
  nomeExercicio: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  subtxt: { fontSize: 14, color: '#666', marginTop: 4 },
  series: { fontSize: 16, fontWeight: 'bold', color: '#0d47a1' },
  botaoVoltar: { backgroundColor: '#0d47a1', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  textoBotao: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});
