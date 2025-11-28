import React, { useState } from 'react';
import { StatusBar, StyleSheet, ScrollView, Image, TouchableOpacity, Text, View } from "react-native";
import { useVideoPlayer, VideoView } from 'expo-video';
import { useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { RootTabParamList } from '../types'; // se não tiver, vamos criar
import Ionicons from 'react-native-vector-icons/Ionicons';

import Texto from '../componentes/Texto';
import Styles from './Perfil/estilosPerfil';
import stylesGeral from './estiloGeral';

const videoSource = require("../../assets/barbearia.mp4");

type NavigationProp = BottomTabNavigationProp<RootTabParamList, 'Sobre'>;

export default function Sobre() {
    const [isVideoPlaying, setIsVideoPlaying] = useState(false);
    
    const player = useVideoPlayer(videoSource, player => {
        player.loop = false; // Removido loop para evitar travadas
        // Removido player.play() para não começar automático
    });

    const toggleVideo = () => {
        if (isVideoPlaying) {
            player.pause();
            setIsVideoPlaying(false);
        } else {
            player.play();
            setIsVideoPlaying(true);
        }
    };

    const navigation = useNavigation<NavigationProp>();

    const navigateToAgendamento = () => {
        navigation.navigate('Cortes');
    };

    return (
        <ScrollView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#050518" />
            
            <View style={styles.header}>
                <Image source={require('../../assets/logo.jpg')} style={styles.logo} resizeMode="contain" />
                <Texto style={styles.titulo}>Vitin’s Barbershop</Texto>
                <Texto style={styles.subtitulo}>Tradição e estilo em cada corte</Texto>
            </View>

            <View style={styles.content}>
                <Texto style={styles.paragrafo}>
                    A Vitin’s Barbershop é uma barbearia localizada em Diadema, que combina o melhor da tradição com um atendimento moderno e de qualidade. Com um ambiente acolhedor e uma equipe de profissionais qualificados, a barbearia oferece cortes e serviços personalizados para quem busca estilo e conforto.
                </Texto>

                <Image source={require('../../assets/Produtos/barbearia.jpeg')} style={styles.imagem} resizeMode="cover" />

                <Texto style={styles.paragrafo}>
                    A experiência vai além do corte: é sobre cuidar de cada detalhe para que você se sinta bem em cada visita.
                </Texto>

                <TouchableOpacity onPress={toggleVideo} style={styles.video}>
    <VideoView style={styles.video} player={player} allowsFullscreen allowsPictureInPicture />
    {!isVideoPlaying && (
        <View style={{ 
            position: 'absolute', 
            justifyContent: 'center', 
            alignItems: 'center', 
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.3)'
        }}>
            <Ionicons name="play" size={50} color="#fff" />
        </View>
    )}
</TouchableOpacity>

                <Text style={styles.callout}>
                    Venha conhecer nossos serviços e agende seu horário! Estamos prontos para atender você com o melhor da barbearia.
                </Text>

                <TouchableOpacity style={stylesGeral.botaoAgendar} onPress={navigateToAgendamento}>
                    <Ionicons name="calendar" size={20} color="#fff" style={{ marginRight: 8 }} />
                    <Text style={stylesGeral.textoBotaoAgendar}>Agendar agora</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#050518",
        flex: 1,
    },
    header: {
        alignItems: 'center',
        paddingTop: 40,
        paddingBottom: 24,
        paddingHorizontal: 24,
    },
    logo: {
        width: 180,
        height: 180,
        marginBottom: 16,
    },
    titulo: {
        fontSize: 36,
        color: '#fff',
        fontFamily: 'BebasNeue_400Regular',
        textAlign: 'center',
        marginBottom: 4,
    },
    subtitulo: {
        fontSize: 18,
        color: '#00BFFF',
        fontFamily: 'BebasNeue_400Regular',
        textAlign: 'center',
    },
    content: {
        paddingHorizontal: 24,
        paddingBottom: 40,
    },
    paragrafo: {
        fontSize: 20,
        color: '#ccc',
        lineHeight: 28,
        marginBottom: 24,
        textAlign: 'justify',
    },
    imagem: {
        width: '100%',
        height: 220,
        borderRadius: 12,
        marginBottom: 24,
    },
    video: {
        width: '100%',
        height: 200,
        borderRadius: 12,
        marginBottom: 24,
    },
    callout: {
        fontSize: 28,
        color: '#fff',
        fontFamily: 'BebasNeue_400Regular',
        textAlign: 'center',
        marginBottom: 24,
    },
});
