// src/estiloGeral.tsx
import { StyleSheet } from "react-native";

const stylesGeral = StyleSheet.create({
  // Botão principal com neon azul
  botaoAudio: {
    backgroundColor: "#003d82",
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 12,
    borderWidth: 2,
    borderColor: "#00BFFF",
    shadowColor: "#00BFFF",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    elevation: 8,
  },
  textoBotao: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 1,
  },

  // Botões de dias (dias futuros)
  botaoDia: {
    backgroundColor: "#003d82",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginHorizontal: 6,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 60,
    borderWidth: 1,
    borderColor: "#00BFFF",
    shadowColor: "#00BFFF",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 4,
  },
  botaoDiaSelecionado: {
    backgroundColor: "#00BFFF",
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 10,
  },
  textoDia: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
    textAlign: "center",
  },

  // Botões de horários
  botaoHorario: {
    backgroundColor: "#003d82",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 25,
    marginHorizontal: 6,
    marginVertical: 6,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 80,
    borderWidth: 1,
    borderColor: "#00BFFF",
    shadowColor: "#00BFFF",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 4,
  },
  botaoHorarioSelecionado: {
    backgroundColor: "#00BFFF",
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 10,
  },
  textoHorario: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
    textAlign: "center",
  },

  // Botão de agendar (destaque)
  botaoAgendar: {
    backgroundColor: "#003d82",
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 16,
    borderWidth: 2,
    borderColor: "#00BFFF",
    shadowColor: "#00BFFF",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 10,
  },
  textoBotaoAgendar: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
    letterSpacing: 2,
  },
});

export default stylesGeral;
