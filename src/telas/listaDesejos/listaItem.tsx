import { Card } from "react-native-paper";
import { View, Alert  } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

import Texto from "../../componentes/Texto";
import styles from "./estilosListaDesejos";
import React from "react";

//Organiza os itens em duas colunas
  const renderItem = ({ item }: { item: any }) => <CadaItem {...item} />;

  //Excluir um item específico da lista de desejos
  // Recebe lista e setLista como parâmetros
  async function excluirItem(id: number, lista: any[], setLista: (lista: any[]) => void) {
    try {
      const novaLista = lista.filter((item) => item.id !== id);
      setLista(novaLista);
      await AsyncStorage.setItem("ListaDesejos", JSON.stringify(novaLista));
      Alert.alert("Item removido da lista de desejos!");
      console.log("Item removido:", id);
    } catch (error) {
      console.error("Erro ao remover item:", error);
    }
  }

export default function CadaItem({id, nome, descricao, imagem, preco }: any) {
    return <View style={styles.cardContainer}>
                <Card mode="elevated" style={styles.card}>
                    <Card.Content>
                        <Card.Cover source={imagem} style={styles.imagem} />
                        <Texto style={styles.nomeProduto}>{nome}</Texto>
                    </Card.Content>
                </Card>
        </View>
}