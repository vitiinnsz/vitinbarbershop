import React, { useState, useCallback } from "react";
import { FlatList, View, TouchableOpacity, Alert, Image, SafeAreaView } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";

import Texto from "../../componentes/Texto";
import styles from "./estilosListaDesejos";

export default function ListaDesejos() {
    const [lista, setLista] = useState<any[]>([]);

    // Carrega os dados do AsyncStorage quando a tela ganha foco
    useFocusEffect(
        useCallback(() => {
            async function carregaListaDesejos() {
                const listaSalva = await AsyncStorage.getItem("ListaDesejos");
                setLista(listaSalva ? JSON.parse(listaSalva) : []);
                console.log("Lista carregada:", listaSalva);
            }
            carregaListaDesejos();
        }, [])
    );

    // Função para limpar lista
    async function limpaListaDesejos() {
        try {
            await AsyncStorage.removeItem("ListaDesejos");
            setLista([]);
            Alert.alert("Lista de desejos limpa com sucesso!");
        } catch (error) {
            console.error("Erro ao limpar lista:", error);
        }
    }

    return (
        <SafeAreaView style={styles.listaContainer}>
            <Texto style={styles.titulo}>Lista de Desejos</Texto>
            <Texto style={styles.textoLista}>
                Estes são os produtos adicionados na sua Lista de Desejos
            </Texto>

            <FlatList
                data={lista}
                keyExtractor={(item) => item.id.toString()}
                numColumns={2}
                contentContainerStyle={{ paddingBottom: 20, backgroundColor: "#111" }} // fundo escuro
                renderItem={({ item }) => (
                    <View style={styles.cardContainer}>
                        <View style={styles.card}>
                            <Image source={item.imagem} style={styles.imagem} />
                            <Texto style={styles.nomeProduto}>{item.nome}</Texto>
                            <TouchableOpacity
                                style={styles.botaoApagar}
                                onPress={async () => {
                                    const novaLista = lista.filter((i) => i.id !== item.id);
                                    setLista(novaLista);
                                    await AsyncStorage.setItem("ListaDesejos", JSON.stringify(novaLista));
                                    Alert.alert("Item removido da lista!");
                                }}
                            >
                                <Texto style={{ color: "#fff", fontWeight: "bold" }}>Remover</Texto>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
            />

            <TouchableOpacity style={styles.botaoApagar} onPress={limpaListaDesejos}>
                <Texto style={{ color: "#fff", fontWeight: "bold", textAlign: "center" }}>
                    Limpar Lista de Desejos
                </Texto>
            </TouchableOpacity>
        </SafeAreaView>
    );
}
