import { StyleSheet } from "react-native";

const estilosProdutos = StyleSheet.create({
  corFundo: {
    backgroundColor: "#0A0A23", // fundo escuro
    flex: 1,
    paddingBottom: 20,
  },
  titulos: {
    fontSize: 24,
    color: "#FFFFFF",
    fontWeight: "bold",
    textAlign: "center",
    paddingTop: 15,
  },
  card: {
    backgroundColor: "#FFFFFF",
    margin: 10,
    borderRadius: 10,
    elevation: 5,
  },
  nomeProduto: {
    color: "#000000", // texto preto
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 5,
  },
  descProduto: {
    color: "#000000", // texto preto
    fontWeight: "normal",
    fontSize: 16,
    marginBottom: 10,
  },
  preco: {
    color: "#000000", // azul vibrante
    fontWeight: "bold",
    fontSize: 16,
    marginRight: 20,
  },
  imagem: {
    width: "100%",
    height: 200,
    borderRadius: 8,
  },
  botaoAgendar: {
    backgroundColor: "#E50914", // vermelho da logo
    padding: 10,
    borderRadius: 5,
    alignSelf: "flex-end",
    margin: 10,
    marginTop: 0,
    marginBottom: 15,
    
  },
  textoBotao: {
    color: "#FFFFFF",
    fontWeight: "bold",
    textAlign: "center",
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "#0A0A23AA", // fundo escuro com transparência
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    backgroundColor: "#FFFFFF",
    width: "85%",
    borderRadius: 10,
    padding: 20,
    alignItems: "center",
  },
  imagemModal: {
    width: "100%",
    height: 200,
    borderRadius: 8,
    marginBottom: 15,
  },
    pagerView: {
        width: "100%",
        height: 200,
    },
    page: {
        justifyContent: "center",
        alignItems: "center",
    },
    
});

export default estilosProdutos;


// Estilos para o modal
const modalStyles = StyleSheet.create({
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
    },
    modalContent: {
        width: '85%',
        backgroundColor: '#1C1C2E',
        borderRadius: 20,
        padding: 20,
        alignItems: 'center',
    },
    });

    
export { modalStyles };

