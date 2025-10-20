// App.tsx
import React, { useState } from "react";
import { View, TouchableOpacity } from "react-native";
import { useFonts, BebasNeue_400Regular } from "@expo-google-fonts/bebas-neue";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useAudioPlayer } from "expo-audio";

import Sobre from "./src/telas/Sobre";
import Perfil from "./src/telas/Perfil";
import Produtos from "./src/telas/Produto";
import Lista from "./src/telas/listaDesejos";
import Jogos from "./JogosTV";

import Lista_produtos from "./src/mocks/listaProdutos";
import styles from "./src/telas/estiloGeral";

// Função para renderizar a tela de produtos
function MenuProdutos() {
  return <Produtos {...Lista_produtos} />;
}

// Áudio
function MenuAudio() {
  const audioSource = require("./assets/Audio.mp3");
  const player = useAudioPlayer(audioSource);
  const [isPlaying, setIsPlaying] = useState(false);

  const onOff = () => {
    if (isPlaying) {
      player.pause();
      setIsPlaying(false);
    } else {
      player.play();
      setIsPlaying(true);
    }
  };

  return (
    <TouchableOpacity onPress={onOff} style={styles.botaoAudio}>
      <Ionicons name={isPlaying ? "pause" : "play"} size={30} color="#fff" />
    </TouchableOpacity>
  );
}

const Tab = createBottomTabNavigator();

function Menu() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === "Sobre") iconName = focused ? "accessibility" : "accessibility-outline";
          if (route.name === "Cortes") iconName = focused ? "cut" : "cut-outline";
          if (route.name === "Lista de Desejos") iconName = focused ? "cart" : "cart-outline";
          if (route.name === "Perfil") iconName = focused ? "person-circle" : "person-circle-outline";
          if (route.name === "Jogos na TV") iconName = focused ? "football" : "football-outline";
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "black",
        tabBarInactiveTintColor: "gray",
        headerShown: false,
      })}
    >
      <Tab.Screen name="Sobre" component={Sobre} />
      <Tab.Screen name="Cortes" component={MenuProdutos} />
      <Tab.Screen name="Lista de Desejos" component={Lista} />
      <Tab.Screen name="Perfil" component={Perfil} />
      <Tab.Screen name="Jogos na TV" component={Jogos} />
    </Tab.Navigator>
  );
}

export default function App() {
  const [fontsLoaded] = useFonts({ FontePadrao: BebasNeue_400Regular });

  if (!fontsLoaded) return <View />;

  return (
    <NavigationContainer>
      <Menu />
      <MenuAudio />
    </NavigationContainer>
  );
}
