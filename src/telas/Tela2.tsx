// Tela2.tsx - Dashboard Original do FitLife com Botão Sair
import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';

export default function Tela2({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      {/* CABEÇALHO */}
      <View style={styles.header}>
        <Text style={styles.boasVindas}>Olá, João!</Text>
        <View style={styles.linhaDivisoria} />
      </View>

      {/* RESUMO DA SEMANA */}
      <Text style={styles.secaoTitulo}>Resumo da Semana</Text>
      <View style={styles.resumoContainer}>
        <View style={[styles.cardResumo, { backgroundColor: '#5ea3f4' }]}>
          <Text style={styles.cardNumero}>5</Text>
          <Text style={styles.cardSub}>Treinos</Text>
          <Text style={styles.cardMini}>Est Semana</Text>
        </View>

        <View style={[styles.cardResumo, { backgroundColor: '#cfd8dc' }]}>
          <Text style={[styles.cardNumero, { color: '#333' }]}>1800</Text>
          <Text style={[styles.cardSub, { color: '#555' }]}>kcal</Text>
          <Text style={[styles.cardMini, { color: '#666' }]}>Calorias{'\n'}Queimadas</Text>
        </View>

        <View style={[styles.cardResumo, { backgroundColor: '#f5a63f' }]}>
          <Text style={styles.cardNumero}>3h 20m</Text>
          <Text style={styles.cardSub}>Tempo</Text>
          <Text style={styles.cardMini}>Total de Treino</Text>
        </View>
      </View>

      {/* BOTÕES QUADRADOS DE NAVEGAÇÃO */}
      <View style={styles.botoesGrid}>
        <TouchableOpacity style={styles.botaoQuadrado} onPress={() => navigation.navigate('Tela3')}>
          <Text style={styles.iconeEmoji}>🏋️‍♂️</Text>
          <Text style={styles.textoBotaoQuadrado}>Treinos</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoQuadrado} onPress={() => navigation.navigate('Tela4')}>
          <Text style={styles.iconeEmoji}>📊</Text>
          <Text style={styles.textoBotaoQuadrado}>Progresso</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoQuadrado} onPress={() => navigation.navigate('Tela5')}>
          <Text style={styles.iconeEmoji}>⚙️</Text>
          <Text style={styles.textoBotaoQuadrado}>Configurações</Text>
        </TouchableOpacity>
      </View>

      {/* BOTÃO DO PERFIL / RECURSO NATIVO */}
      <TouchableOpacity style={styles.botaoPerfil} onPress={() => navigation.navigate('Tela6')}>
        <Text style={styles.textoBotaoPerfil}>👤 Ver Meu Perfil (Recurso Nativo)</Text>
      </TouchableOpacity>

      {/* BOTÃO SAIR DO APLICATIVO ADICIONADO NO PADRÃO */}
      <TouchableOpacity style={styles.botaoSair} onPress={() => navigation.navigate('Tela1')}>
        <Text style={styles.textoBotaoSair}>🚪 Sair do Aplicativo</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff', paddingHorizontal: 20, paddingTop: 20 },
  header: { marginTop: 20, marginBottom: 15 },
  boasVindas: { fontSize: 32, fontWeight: 'bold', color: '#0d47a1' },
  linhaDivisoria: { height: 1, backgroundColor: '#e0e0e0', marginTop: 15 },
  secaoTitulo: { fontSize: 18, fontWeight: 'bold', color: '#0d47a1', marginBottom: 15 },
  resumoContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 25 },
  cardResumo: { flex: 1, height: 110, borderRadius: 8, padding: 10, marginHorizontal: 4, justifyContent: 'space-between' },
  cardNumero: { fontSize: 20, fontWeight: 'bold', color: '#ffffff' },
  cardSub: { fontSize: 13, fontWeight: '600', color: '#ffffff', marginTop: -5 },
  cardMini: { fontSize: 10, color: 'rgba(255,255,255,0.8)' },
  botoesGrid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  botaoQuadrado: { flex: 1, backgroundColor: '#1565c0', height: 100, borderRadius: 6, marginHorizontal: 4, justifyContent: 'center', alignItems: 'center', elevation: 3 },
  iconeEmoji: { fontSize: 26, marginBottom: 8 },
  textoBotaoQuadrado: { color: '#ffffff', fontSize: 14, fontWeight: 'bold' },
  botaoPerfil: { backgroundColor: '#0d47a1', flexDirection: 'row', height: 50, borderRadius: 6, justifyContent: 'center', alignItems: 'center', marginBottom: 12, elevation: 2 },
  textoBotaoPerfil: { color: '#ffffff', fontSize: 15, fontWeight: 'bold' },
  botaoSair: { backgroundColor: '#ffebee', height: 45, borderRadius: 6, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#ffcdd2', marginBottom: 20 },
  textoBotaoSair: { color: '#c62828', fontSize: 15, fontWeight: 'bold' }
});
