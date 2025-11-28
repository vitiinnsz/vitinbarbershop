// App.tsx
import React, { useEffect, useState } from "react";
import { View, TouchableOpacity, ActivityIndicator } from "react-native";
import { useFonts, BebasNeue_400Regular } from "@expo-google-fonts/bebas-neue";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import Ionicons from "react-native-vector-icons/Ionicons";
import { Audio } from 'expo-av';

import Sobre from "./src/telas/Sobre";
import Perfil from "./src/telas/Perfil";
import Produtos from "./src/telas/Produto";
import Lista from "./src/telas/listaDesejos";
import Jogos from "./JogosTV";
import Auth from "./src/telas/Auth";
import Agendamentos from "./src/telas/Agendamentos";

import Lista_produtos from "./src/mocks/listaProdutos";
import styles from "./src/telas/estiloGeral";
import { supabase } from "./src/services/supabase";
import { isAdmin } from "./src/services/auth";

// Função para renderizar a tela de produtos
function MenuProdutos() {
  return <Produtos {...Lista_produtos} />;
}

// Áudio
function MenuAudio() {
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  async function loadSound() {
    try {
      // Se já tem um som, não recarrega
      if (sound) {
        if (!isPlaying) {
          await sound.playAsync();
          setIsPlaying(true);
        }
        return;
      }

      const { sound: newSound } = await Audio.Sound.createAsync(
        require("./assets/Audio.mp3"),
        { 
          shouldPlay: true,
          volume: 0.3, // Volume baixo (30%)
          isLooping: false // Removido loop para evitar travadas
        }
      );
      
      // Adicionar listener para reiniciar quando terminar
      newSound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded && status.didJustFinish) {
          newSound.replayAsync();
        }
      });
      
      setSound(newSound);
      setIsPlaying(true);
    } catch (error) {
      console.log("Erro ao carregar áudio:", error);
    }
  }

  useEffect(() => {
    // Carrega o áudio apenas uma vez
    if (!sound) {
      loadSound();
    }
    
    return () => {
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, []); // Array vazio para executar apenas uma vez

  const onOff = async () => {
    if (!sound) return;
    
    if (isPlaying) {
      await sound.pauseAsync();
      setIsPlaying(false);
    } else {
      await sound.playAsync();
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
const Stack = createStackNavigator();

function Menu({ userEmail }: { userEmail?: string | null }) {
  const admin = isAdmin(userEmail);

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
          if (route.name === "Agendamentos") iconName = focused ? "calendar" : "calendar-outline";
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
      {admin && <Tab.Screen name="Agendamentos" component={Agendamentos} />}
      <Tab.Screen name="Jogos na TV" component={Jogos} />
    </Tab.Navigator>
  );
}

export default function App() {
  const [fontsLoaded] = useFonts({ FontePadrao: BebasNeue_400Regular });
  const [initializing, setInitializing] = useState(true);
  const [userEmail, setUserEmail] = useState<string | null | undefined>(undefined);

  useEffect(() => {
    async function loadSession() {
      const { data } = await supabase.auth.getSession();
      setUserEmail(data.session?.user?.email ?? null);
      setInitializing(false);
    }

    loadSession();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserEmail(session?.user?.email ?? null);
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  if (!fontsLoaded || initializing) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator />
      </View>
    );
  }

  const isLogged = !!userEmail;

  return (
    <NavigationContainer>
      <View style={{ position: 'absolute', top: 50, right: 20, zIndex: 1000 }}>
        <MenuAudio />
      </View>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isLogged ? (
          <Stack.Screen name="Main">
            {() => <Menu userEmail={userEmail} />}
          </Stack.Screen>
        ) : (
          <Stack.Screen name="Auth" component={Auth} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
