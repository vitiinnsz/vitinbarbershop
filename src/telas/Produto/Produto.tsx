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
import { criarAgendamento } from "../../services/agendamentos";
import { buscarHorariosDisponiveis, bloquearHorario } from "../../services/horarios";

export default function Produto(props: any) {
  const { id, nome, descricao, imagem, preco, slider } = props.prod;
  const [modalAberto, setModalAberto] = useState(false);
  const [diaSelecionado, setDiaSelecionado] = useState<string | null>(null);
  const [horarioSelecionado, setHorarioSelecionado] = useState<string | null>(null);
  const [barbeiroSelecionado, setBarbeiroSelecionado] = useState('Victor');
  const [horariosDisponiveis, setHorariosDisponiveis] = useState<string[]>([]);
  const [loadingHorarios, setLoadingHorarios] = useState(false);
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

  const horarios = diaSelecionado ? horariosDisponiveis : [];

  const selecionarData = async (data: string) => {
    setDiaSelecionado(data);
    setHorarioSelecionado(null);
    setLoadingHorarios(true);
    try {
      const horarios = await buscarHorariosDisponiveis(barbeiroSelecionado, data);
      setHorariosDisponiveis(horarios);
    } catch (e) {
      console.error('Erro ao buscar horários:', e);
    } finally {
      setLoadingHorarios(false);
    }
  };

  const confirmarAgendamento = async () => {
    if (!diaSelecionado || !horarioSelecionado) {
      setMensagem("Selecione um dia e horário antes de confirmar!");
      return;
    }

    try {
      // Monta a data/hora no formato ISO local (sem forçar UTC)
      const [ano, mes, dia] = diaSelecionado.split('-');
      const [hora, minuto] = horarioSelecionado.split(':');
      const dataHoraISO = `${ano}-${mes}-${dia}T${hora.padStart(2, '0')}:${minuto.padStart(2, '0')}:00`;

      await criarAgendamento({
        servico: nome,
        data_hora: dataHoraISO,
        observacoes: `Agendado via app para ${diaSelecionado} às ${horarioSelecionado} com ${barbeiroSelecionado}`,
        barbeiro: barbeiroSelecionado,
      });

      // Bloqueia horário no banco
      await bloquearHorario(barbeiroSelecionado, diaSelecionado, horarioSelecionado);

      setMensagem(
        `Agendamento confirmado para ${nome} em ${diaSelecionado} às ${horarioSelecionado} com ${barbeiroSelecionado}!`
      );
      setModalAberto(false);
      setDiaSelecionado(null);
      setHorarioSelecionado(null);
    } catch (e: any) {
      console.error('Erro ao criar agendamento:', e);
      setMensagem('Erro ao confirmar agendamento. Tente novamente.');
    }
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

              {/* Seleção de barbeiro */}
              <Texto style={{ color: "#fff", fontWeight: "bold", marginTop: 10, marginBottom: 8 }}>
                Escolha o barbeiro
              </Texto>
              <View style={{ flexDirection: "row", justifyContent: "center", marginBottom: 16 }}>
                <TouchableOpacity
                  onPress={() => setBarbeiroSelecionado('Victor')}
                  style={[
                    {
                      padding: 12,
                      borderRadius: 8,
                      borderWidth: 2,
                      borderColor: barbeiroSelecionado === 'Victor' ? '#00BFFF' : '#555',
                      backgroundColor: barbeiroSelecionado === 'Victor' ? '#00BFFF20' : '#111',
                      marginHorizontal: 8,
                    },
                  ]}
                >
                  <Text style={{ color: '#fff', fontFamily: 'BebasNeue_400Regular', fontSize: 16 }}>
                    Victor
                  </Text>
                </TouchableOpacity>
              </View>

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
                  {loadingHorarios ? (
                    <Text style={{ color: '#ccc', textAlign: 'center', marginTop: 10 }}>
                      Carregando horários...
                    </Text>
                  ) : (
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
                      {horariosDisponiveis.length > 0 ? (
                        horariosDisponiveis.map((h) => (
                          <TouchableOpacity
                            key={h}
                            onPress={() => setHorarioSelecionado(h)}
                            style={[
                              stylesGeral.botaoHorario,
                              horarioSelecionado === h && stylesGeral.botaoHorarioSelecionado,
                            ]}
                          >
                            <Text
                              style={[
                                stylesGeral.textoHorario,
                                horarioSelecionado === h && {
                                  color: "#000",
                                  fontWeight: "bold",
                                },
                              ]}
                            >
                              {h}
                            </Text>
                          </TouchableOpacity>
                        ))
                      ) : (
                        <Text style={{ color: '#aaa', textAlign: 'center', marginTop: 10 }}>
                          Nenhum horário disponível neste dia.
                        </Text>
                      )}
                    </View>
                  )}
                </>
              )}
              {/* Botão confirmar */}
              <TouchableOpacity
                style={stylesGeral.botaoAgendar}
                onPress={confirmarAgendamento}
              >
                <Text style={stylesGeral.textoBotaoAgendar}>Confirmar Agendamento</Text>
              </TouchableOpacity>
            </ScrollView>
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
              backgroundColor: "#fff",
              padding: 20,
              borderRadius: 8,
              alignItems: "center",
            }}
          >
            <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 10 }}>
              {mensagem}
            </Text>
            <TouchableOpacity
              style={{
                backgroundColor: "#00BFFF",
                paddingVertical: 10,
                paddingHorizontal: 20,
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
