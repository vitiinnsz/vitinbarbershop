import React from "react";
import { FlatList, View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

import CadaProduto from './Produto';
import styles from "./estilosProduto";

export default function Index({ itens }: any) {
    return (
        <SafeAreaView style={styles.container}>
            {/* Cabeçalho Fixo */}
            <View style={styles.header}>
                <Text style={styles.titulo}>Nossos Serviços</Text>
                <Text style={styles.subtitulo}>Escolha e agende seu horário</Text>
            </View>
            
            {/* Lista de Serviços */}
            <FlatList
                data={itens.lista}
                renderItem={({ item }) => <CadaProduto prod={item} />}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.listaContainer}
                showsVerticalScrollIndicator={false}
                // Adiciona espaço extra no topo para o cabeçalho fixo
                ListHeaderComponent={<View style={{ height: 20 }} />}
            />
        </SafeAreaView>
    );
}

const additionalStyles = StyleSheet.create({
    listaContainer: {
        paddingBottom: 40,
        paddingHorizontal: 16,
    },
});