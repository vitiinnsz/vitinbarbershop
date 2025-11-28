import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { listarAgendamentos, Agendamento } from '../services/agendamentos';
import styles from './estiloGeral';

const localStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    color: '#fff', 
    fontSize: 24,
    fontFamily: 'BebasNeue_400Regular',
  },
  listContainer: {
    flex: 1,
  },
  itemContainer: {
    backgroundColor: '#1a1a1a',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#00BFFF',
  },
  itemContainerConcluido: {
    borderLeftColor: '#28a745',
    opacity: 0.8,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  clienteText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  servicoText: {
    color: '#00BFFF',
    fontSize: 14,
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  statusAgendado: {
    backgroundColor: '#00BFFF',
    color: '#fff',
  },
  statusConcluido: {
    backgroundColor: '#28a745',
    color: '#fff',
  },
  dataText: {
    color: '#aaa',
    fontSize: 12,
    marginTop: 4,
  },
  observacaoText: {
    color: '#ccc',
    fontSize: 14,
    marginTop: 8,
    fontStyle: 'italic',
  },
});

export default function Agendamentos({ navigation }) {
  const [itens, setItens] = useState<Agendamento[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  async function carregar() {
    setRefreshing(true);
    try {
      const data = await listarAgendamentos();
      setItens(data);
    } catch (e) {
      console.error('Erro ao carregar agendamentos:', e);
    } finally {
      setRefreshing(false);
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  return (
    <View style={localStyles.container}>
      <View style={localStyles.header}>
        <Text style={localStyles.title}>Agendamentos</Text>
        <TouchableOpacity onPress={carregar} style={{ padding: 8 }}>
          <Text style={{ color: '#00BFFF' }}>Atualizar</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        style={localStyles.listContainer}
        data={itens}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const isConcluido = item.status === 'concluido';
          return (
            <View style={[
              localStyles.itemContainer,
              isConcluido && localStyles.itemContainerConcluido
            ]}>
              <View style={localStyles.itemHeader}>
                <Text style={localStyles.clienteText}>{item.cliente_nome}</Text>
                <Text style={[
                  localStyles.statusText,
                  isConcluido ? localStyles.statusConcluido : localStyles.statusAgendado
                ]}>
                  {isConcluido ? 'Concluído' : 'Agendado'}
                </Text>
              </View>
              <Text style={localStyles.servicoText}>{item.servico}</Text>
              <Text style={localStyles.dataText}>
                {new Date(item.data_hora).toLocaleDateString('pt-BR', {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </Text>
              {item.barbeiro && (
                <Text style={{ color: '#00BFFF', fontSize: 14, marginTop: 4 }}>
                  Barbeiro: {item.barbeiro}
                </Text>
              )}
              {item.observacoes && (
                <Text style={localStyles.observacaoText}>
                  Obs: {item.observacoes}
                </Text>
              )}
            </View>
          );
        }}
        ListEmptyComponent={
          <View style={{ padding: 20, alignItems: 'center' }}>
            <Text style={{ color: '#666', textAlign: 'center' }}>
              {refreshing ? 'Carregando...' : 'Nenhum agendamento encontrado.'}
            </Text>
          </View>
        }
        refreshing={refreshing}
        onRefresh={carregar}
        contentContainerStyle={{ paddingBottom: 40 }}
      />
    </View>
  );
}
