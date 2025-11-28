import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  StyleSheet,
  TextInput,
  Image,
  StatusBar,
  Platform,
} from "react-native";
import axios from "axios";

export default function JogosTV() {
  const [jogosHoje, setJogosHoje] = useState<any[]>([]);
  const [jogosAmanha, setJogosAmanha] = useState<any[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [pesquisa, setPesquisa] = useState("");

  const API_KEY = "3f0f42bd51ea4c8baa4e5c56bbba437c";
  const COMPETITION_ID = "2013"; // Brasileirão Série A
  const TIMEZONE = "America/Sao_Paulo";

  // Formatar data no fuso correto
  function formatDateInTZ(isoDate: string | Date) {
    const dt = new Date(isoDate);
    const parts = new Intl.DateTimeFormat("en", {
      timeZone: TIMEZONE,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(dt);

    const y = parts.find((p) => p.type === "year")?.value;
    const m = parts.find((p) => p.type === "month")?.value;
    const d = parts.find((p) => p.type === "day")?.value;
    return `${y}-${m}-${d}`;
  }

  // Formatar hora
  function formatTimeInTZ(isoDate: string | Date) {
    const dt = new Date(isoDate);
    return new Intl.DateTimeFormat("pt-BR", {
      timeZone: TIMEZONE,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(dt);
  }

  // Traduzir status
  function traduzStatus(status: string) {
    switch (status) {
      case "SCHEDULED":
        return "Agendado";
      case "IN_PLAY":
        return "Em andamento";
      case "PAUSED":
        return "Intervalo";
      case "FINISHED":
        return "Finalizado";
      default:
        return status;
    }
  }

  useEffect(() => {
    let mounted = true;

    const buscarJogos = async () => {
      try {
        setCarregando(true);
        setErro(null);

        const hoje = new Date();
        const hojeStr = formatDateInTZ(hoje);

        const amanha = new Date(hoje);
        amanha.setDate(hoje.getDate() + 1);
        const amanhaStr = formatDateInTZ(amanha);

        const res = await axios.get(
          `https://api.football-data.org/v4/competitions/${COMPETITION_ID}/matches`,
          {
            params: { dateFrom: hojeStr, dateTo: amanhaStr },
            headers: { "X-Auth-Token": API_KEY },
          }
        );

        const allMatches: any[] = res.data?.matches || [];

        const hojeMatches = allMatches
          .filter((m) => formatDateInTZ(m.utcDate) === hojeStr)
          .map((m) => ({
            ...m,
            horario: formatTimeInTZ(m.utcDate),
            statusTraduzido: traduzStatus(m.status),
          }));

        const amanhaMatches = allMatches
          .filter((m) => formatDateInTZ(m.utcDate) === amanhaStr)
          .map((m) => ({
            ...m,
            horario: formatTimeInTZ(m.utcDate),
            statusTraduzido: traduzStatus(m.status),
          }));

        if (!mounted) return;
        setJogosHoje(hojeMatches);
        setJogosAmanha(amanhaMatches);
      } catch (e) {
        if (mounted) setErro("Erro ao carregar os jogos.");
      } finally {
        if (mounted) setCarregando(false);
      }
    };

    buscarJogos();
    return () => {
      mounted = false;
    };
  }, []);

  // filtro pesquisa
  function filtrarLista(lista: any[]) {
    if (!pesquisa) return lista;
    const q = pesquisa.toLowerCase();
    return lista.filter(
      (j) =>
        j.homeTeam?.name?.toLowerCase().includes(q) ||
        j.awayTeam?.name?.toLowerCase().includes(q)
    );
  }

  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.item}>
      <View style={styles.timeRow}>
        <Image source={{ uri: item.homeTeam?.crest }} style={styles.escudo} />
        <Text style={styles.timeName}>{item.homeTeam?.shortName}</Text>

        {/* Placar */}
        <Text style={styles.placar}>
          {item.score?.fullTime?.home != null ? item.score.fullTime.home : "-"}
          {"  x  "}
          {item.score?.fullTime?.away != null ? item.score.fullTime.away : "-"}
        </Text>

        <Text style={styles.timeName}>{item.awayTeam?.shortName}</Text>
        <Image source={{ uri: item.awayTeam?.crest }} style={styles.escudo} />
      </View>

      {/* Info embaixo */}
      <Text style={styles.info}>
        {item.horario} • {item.statusTraduzido}
      </Text>
    </View>
  );

  return (
    <SafeAreaView
      style={[
        styles.container,
        { paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0 },
      ]}
    >
      {/* Barra de pesquisa */}
      <View style={styles.searchWrap}>
        <TextInput
          style={styles.input}
          placeholder="Pesquisar por time..."
          value={pesquisa}
          onChangeText={setPesquisa}
        />
      </View>

      {carregando ? (
        <Text style={styles.texto}>Carregando...</Text>
      ) : erro ? (
        <Text style={styles.erro}>{erro}</Text>
      ) : (
        <>
          <Text style={styles.titulo}>Jogos de Hoje</Text>
          <FlatList
            data={filtrarLista(jogosHoje)}
            keyExtractor={(item, idx) => String(item.id ?? idx)}
            renderItem={renderItem}
          />

          <Text style={styles.titulo}>Jogos de Amanhã</Text>
          <FlatList
            data={filtrarLista(jogosAmanha)}
            keyExtractor={(item, idx) => "a-" + String(item.id ?? idx)}
            renderItem={renderItem}
          />
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },
  searchWrap: { marginBottom: 12 },
  input: {
    backgroundColor: "#f1f1f1",
    padding: 10,
    borderRadius: 8,
    fontSize: 14,
  },
  titulo: {
    fontSize: 20,
    fontWeight: "bold",
    marginVertical: 12,
    color: "#333",
  },
  item: {
    backgroundColor: "#f9f9f9",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  timeRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  escudo: { width: 28, height: 28, marginHorizontal: 6, resizeMode: "contain" },
  timeName: { fontSize: 16, fontWeight: "600", color: "#333" },
  placar: { fontSize: 16, fontWeight: "bold", color: "#111", marginHorizontal: 8 },
  info: { textAlign: "center", marginTop: 6, color: "#666" },
  texto: { textAlign: "center", marginTop: 20, color: "#333" },
  erro: { textAlign: "center", color: "red", marginTop: 20 },
});
