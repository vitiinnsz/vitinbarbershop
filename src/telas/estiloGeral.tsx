// src/estiloGeral.tsx
import { StyleSheet } from "react-native";

const stylesGeral = StyleSheet.create({
  // Botão principal (Agendar)
  botaoAudio: {
    backgroundColor: "#111",
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 12,
    borderWidth: 2,
    borderColor: "#00BFFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  textoBotao: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 1,
  },

  // Botões de dias (dias futuros)
  botaoDia: {
    backgroundColor: "#111",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginHorizontal: 6,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 60,
  },
  botaoDiaSelecionado: {
    backgroundColor: "#00BFFF",
  },
  textoDia: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
    textAlign: "center",
  },

  // Botões de horários
  botaoHorario: {
    backgroundColor: "#111",
    borderWidth: 2,
    borderColor: "#00BFFF",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    margin: 6,
    minWidth: 80,
    alignItems: "center",
    justifyContent: "center",
  },
  botaoHorarioSelecionado: {
    backgroundColor: "#00BFFF",
    borderColor: "#fff",
  },
  textoHorario: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
});

export default stylesGeral;
