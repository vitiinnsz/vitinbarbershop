import React, { useState, useEffect } from "react";
import {
  View,
  TouchableOpacity,
  Modal,
  Image,
  StatusBar,
  Text,
  ScrollView,
  FlatList,
  Alert,
  Platform,
} from "react-native";
import { Card } from "react-native-paper";
import Ionicons from  "react-native-vector-icons/Ionicons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios"; 

import Texto from "../../componentes/Texto";
import styles from "./estilosProduto";
import stylesGeral from "../estiloGeral";

export default function Produto({
  prod: { id, nome, descricao, imagem, preco, slider },
}: any) {
  const [modalAberto, setModalAberto] = useState(false);
  const [diaSelecionado, setDiaSelecionado] = useState<string | null>(null);
  const [horarioSelecionado, setHorarioSelecionado] = useState<string | null>(null);
  const [mensagem, setMensagem] = useState<string | null>(null);

  // Horários ocupados salvos no AsyncStorage
  const [ocupados, setOcupados] = useState<{ [key: string]: string[] }>({});

  // Carregar horários ocupados salvos
  useEffect(() => {
    const carregarOcupados = async () => {
      try {
        const data = await AsyncStorage.getItem("horariosOcupados");
        if (data) {
          setOcupados(JSON.parse(data));
        }
      } catch (e) {
        console.log("Erro ao carregar horários ocupados", e);
      }
    };
    carregarOcupados();
  }, []);

  // Próximos 7 dias
  const diasFuturos = Array.from({ length: 7 }).map((_, i) => {
    const data = new Date();
    data.setDate(data.getDate() + i);
    const diaNumero = data.getDate();
    const mesNumero = data.getMonth() + 1;
    const mesStr = mesNumero < 10 ? `0${mesNumero}` : mesNumero;
    const fullDate = data.toISOString().split("T")[0];
    const diasSemana = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"];
    return {
      fullDate,
      diaSemana: diasSemana[data.getDay()],
      display: `${diaNumero}/${mesStr}`,
    };
  });

  const horariosDisponiveis = ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"];
  const horarios = diaSelecionado ? horariosDisponiveis : [];

  const selecionarData = (data: string) => {
    setDiaSelecionado(data);
    setHorarioSelecionado(null);
  };

  const confirmarAgendamento = async () => {
    if (!diaSelecionado || !horarioSelecionado) {
      setMensagem("Selecione um dia e horário antes de confirmar!");
      return;
    }

    const horariosDia = ocupados[diaSelecionado] || [];
    if (horariosDia.includes(horarioSelecionado)) {
      Alert.alert("Ops!", "Esse horário já foi reservado.");
      return;
    }

    // Atualiza ocupados local
    const novosOcupados = {
      ...ocupados,
      [diaSelecionado]: [...horariosDia, horarioSelecionado],
    };
    setOcupados(novosOcupados);

    // Salva no AsyncStorage usando axios como simulação de "request local"
    try {
      await axios.post("http://local-salvar/ocupados", novosOcupados, {
        adapter: async (config) => {
          await AsyncStorage.setItem("horariosOcupados", JSON.stringify(novosOcupados));
          return {
            data: novosOcupados,
            status: 200,
            statusText: "OK",
            headers: {},
            config,
          };
        },
      });
    } catch (e) {
      console.log("Erro ao salvar horários ocupados", e);
    }

    setMensagem(
      `Agendamento confirmado para ${nome} em ${diaSelecionado} às ${horarioSelecionado}!`
    );
    setModalAberto(false);
    setDiaSelecionado(null);
    setHorarioSelecionado(null);
  };

  const addListaDesejos = async () => {
    const item = { id, nome, descricao, imagem, preco, slider };
    const lista = (await AsyncStorage.getItem("ListaDesejos")) || "[]";
    const listaAtual = JSON.parse(lista);

    if (listaAtual.some((i: any) => i.id === id)) {
      setMensagem("Este produto já está na sua Lista de Desejos!");
      return;
    }

    listaAtual.push(item);
    await AsyncStorage.setItem("ListaDesejos", JSON.stringify(listaAtual));
    setMensagem("Produto adicionado na sua Lista de Desejos!");
  };

  return (
    <View
      style={[
        styles.card,
        { marginTop: Platform.OS === "android" ? StatusBar.currentHeight : 30 },
      ]}
    >
      <Card mode="elevated">
        <Card.Content>
          <Texto style={styles.nomeProduto}>{nome}</Texto>
        </Card.Content>
        <Card.Cover source={imagem} style={styles.imagem} />
        <Card.Content>
          <Texto style={styles.descProduto}>{descricao}</Texto>
          <Texto
            style={{ ...styles.preco, color: "#00BFFF", fontWeight: "bold" }}
          >
            R$ {preco},00
          </Texto>
        </Card.Content>
        <Card.Actions>
          <TouchableOpacity
            onPress={() => setModalAberto(true)}
            style={stylesGeral.botaoAudio}
          >
            <Texto style={stylesGeral.textoBotao}>
              <Ionicons name="calendar" size={14} color="white" /> Agendar
            </Texto>
          </TouchableOpacity>
          <TouchableOpacity onPress={addListaDesejos}>
            <Ionicons name="heart-outline" size={30} color="purple" />
          </TouchableOpacity>
        </Card.Actions>
      </Card>

      {/* Modal de Agendamento */}
      <Modal
        transparent
        visible={modalAberto}
        animationType="fade"
        onRequestClose={() => setModalAberto(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modal}>
            <StatusBar barStyle="light-content" backgroundColor="#0A0A23" />

            {/* Fechar modal */}
            <TouchableOpacity
              onPress={() => setModalAberto(false)}
              style={{ position: "absolute", top: 10, right: 10, zIndex: 10 }}
            >
              <Ionicons name="close" size={28} color="white" />
            </TouchableOpacity>

            <ScrollView
              contentContainerStyle={{ paddingBottom: 140 }}
              showsVerticalScrollIndicator={false}
            >
              {/* Nome e descrição */}
              <Texto style={styles.nomeProduto}>{nome}</Texto>
              <Texto style={styles.descProduto}>{descricao}</Texto>

              {/* Carrossel */}
              <FlatList
                data={slider}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                keyExtractor={(_, i) => i.toString()}
                style={{ marginVertical: 15 }}
                renderItem={({ item }) => (
                  <View style={{ alignItems: "center", marginHorizontal: 5 }}>
                    <Image
                      source={item}
                      style={{ width: 320, height: 200, borderRadius: 12 }}
                    />
                  </View>
                )}
              />

              {/* Dias futuros */}
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={{ marginVertical: 10 }}
              >
                {diasFuturos.map((dia) => (
                  <TouchableOpacity
                    key={dia.fullDate}
                    onPress={() => selecionarData(dia.fullDate)}
                    style={[
                      stylesGeral.botaoDia,
                      diaSelecionado === dia.fullDate &&
                        stylesGeral.botaoDiaSelecionado,
                    ]}
                  >
                    <Text style={stylesGeral.textoDia}>{dia.diaSemana}</Text>
                    <Text style={stylesGeral.textoDia}>{dia.display}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              {/* Horários disponíveis */}
              {diaSelecionado && (
                <>
                  <Texto
                    style={{ color: "#fff", fontWeight: "bold", marginTop: 10 }}
                  >
                    Horários disponíveis:
                  </Texto>
                  <View
                    style={{
                      flexDirection: "row",
                      flexWrap: "wrap",
                      marginTop: 5,
                      backgroundColor: "#111",
                      padding: 10,
                      borderRadius: 10,
                      justifyContent: "center",
                    }}
                  >
                    {horarios.map((h) => {
                      const ocupado = ocupados[diaSelecionado]?.includes(h);
                      return (
                        <TouchableOpacity
                          key={h}
                          onPress={() => !ocupado && setHorarioSelecionado(h)}
                          disabled={ocupado}
                          style={[
                            stylesGeral.botaoHorario,
                            horarioSelecionado === h &&
                              stylesGeral.botaoHorarioSelecionado,
                            ocupado && { backgroundColor: "#555" },
                          ]}
                        >
                          <Text
                            style={[
                              stylesGeral.textoHorario,
                              horarioSelecionado === h && {
                                color: "#000",
                                fontWeight: "bold",
                              },
                              ocupado && { color: "#999" },
                            ]}
                          >
                            {h}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </>
              )}
            </ScrollView>

            {/* Botão confirmar */}
            <TouchableOpacity
              style={{
                position: "absolute",
                bottom: 20,
                left: 20,
                right: 20,
                backgroundColor: "#007BFF",
                padding: 14,
                borderRadius: 10,
                alignItems: "center",
                elevation: 5,
              }}
              onPress={confirmarAgendamento}
            >
              <Texto
                style={[stylesGeral.textoBotao, { color: "#fff", fontSize: 16 }]}
              >
                Confirmar Agendamento
              </Texto>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Modal de mensagem */}
      {mensagem && (
        <Modal transparent visible={true} animationType="fade">
          <View
            style={{
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: "rgba(0,0,0,0.5)",
            }}
          >
            <View
              style={{
                backgroundColor: "#111",
                padding: 20,
                borderRadius: 15,
                borderWidth: 2,
                borderColor: "#00BFFF",
                alignItems: "center",
                elevation: 5,
              }}
            >
              <Text
                style={{ color: "#fff", fontSize: 16, textAlign: "center" }}
              >
                {mensagem}
              </Text>
              <TouchableOpacity
                style={{
                  marginTop: 10,
                  padding: 10,
                  backgroundColor: "#00BFFF",
                  borderRadius: 8,
                }}
                onPress={() => setMensagem(null)}
              >
                <Text style={{ color: "#000", fontWeight: "bold" }}>Fechar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
  
}
