// Tela4.tsx - Meu Progresso (Corrigido)
import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function Tela4({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Meu Progresso</Text>
      
      <View style={styles.card}>
        <Text style={styles.txt}>Massa Corporal: 78 kg</Text>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.txt}>Percentual de Gordura: 14%</Text>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.txt}>Meta Alcançada: 85%</Text>
      </View>

      {/* BOTÃO DIRECIONADO PARA A TELA DE DIETAS (TELA 5) */}
      <TouchableOpacity 
        style={styles.botao} 
        onPress={() => navigation.navigate('Tela5')}
      >
        <Text style={styles.textoBotao}>Ver Dieta Relacionada</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff', padding: 30, justifyContent: 'center' },
  titulo: { fontSize: 26, fontWeight: 'bold', color: '#0d47a1', marginBottom: 30, textAlign: 'center' },
  card: { backgroundColor: '#f1f8ff', padding: 15, borderRadius: 8, marginBottom: 15, borderWidth: 1, borderColor: '#d0e8ff' },
  txt: { fontSize: 16, color: '#333', fontWeight: '500' },
  botao: { backgroundColor: '#7cb342', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 20 },
  textoBotao: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});
