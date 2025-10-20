import React from "react";
import { StatusBar, StyleSheet, ScrollView, Image, TouchableOpacity, Text } from "react-native";
import { useVideoPlayer, VideoView } from 'expo-video';
import { useNavigation } from '@react-navigation/native';  // Importando o hook de navegação

import Texto from '../componentes/Texto';

const videoSource = require ("../../assets/barbearia.mp4");  // Importando o vídeo da barbearia

export default function Sobre(){
    const player = useVideoPlayer(videoSource, player => {
        player.loop = true;
        player.play();
    });

    const navigation = useNavigation();  // Usando o hook de navegação

    // Função para navegar até a tela de ListaProdutos
    const navigateToProdutos = () => {
        
    };

    return (
        <ScrollView style={estilos.sobre}>
            <StatusBar />
            <Image source={require('../../assets/logo.jpg')} style={estilos.logo} resizeMode="contain"/>
            <Texto style={[estilos.texto_sobre, { fontFamily: "BebasNeue_400Regular" }]}>
                A Vitin’s Barbershop é uma barbearia localizada em Diadema, que combina o melhor da tradição com um atendimento moderno e de qualidade. Com um ambiente acolhedor e uma equipe de profissionais qualificados, a barbearia oferece cortes e serviços personalizados para quem busca estilo e conforto. A experiência vai além do corte: é sobre cuidar de cada detalhe para que você se sinta bem em cada visita.
            </Texto>
            <Image source={require('../../assets/Produtos/barbearia.jpeg')} style={estilos.img_sobre} resizeMode="contain"/>
            
            <Texto style={[estilos.texto_sobre, { fontFamily: "BebasNeue_400Regular" }]}>
                Venha conhecer nossos serviços e agende seu horário! Estamos prontos para atender você com o melhor da barbearia.
                {"\n"}
                {"\n"}
                
            </Texto>

            <VideoView style={estilos.video} player={player} allowsFullscreen allowsPictureInPicture />
        </ScrollView>
    );
}

const estilos = StyleSheet.create({
    sobre: {
        backgroundColor: "#050518",
        paddingVertical: 8,
        paddingHorizontal: 16,
    },
    texto_sobre: {
        color: "white",
        lineHeight: 28,
        fontSize: 18,  // Aumentado de tamanho
        fontWeight: "600",  // Deixado mais forte
        fontFamily: "BebasNeue_400Regular",  // Fonte mais bonita e moderna
    },
    logo: {
        width: 300,
        height: 300,
        alignSelf: "center",
    },
    img_sobre: {
        height: 400,
        alignSelf: "center",
    },
    video: {
        width: 350,
        height: 275,
        alignSelf: "center",
    },
    botao: {
        backgroundColor: '#E63946',  // Cor para o botão
        paddingVertical: 14,
        marginTop: 40,  // Aumentando o marginTop para garantir que o botão tenha espaço
        borderRadius: 5,
        alignItems: 'center',
        width: '80%',  // Garantindo que o botão tenha largura suficiente
        alignSelf: 'center',  // Centralizando o botão
    },
    textoBotao: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
