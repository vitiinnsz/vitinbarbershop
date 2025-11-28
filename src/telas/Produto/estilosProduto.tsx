import { StyleSheet } from "react-native";

const estilosProdutos = StyleSheet.create({
  container: {
    backgroundColor: "#050518",
    flex: 1,
    position: 'relative',
  },
  listaContainer: {
    paddingBottom: 40,
    paddingHorizontal: 16,
    paddingTop: 120, // Espaço para o cabeçalho fixo
  },
  header: {
    backgroundColor: '#050518',
    paddingTop: 40,
    paddingBottom: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  titulo: {
    fontSize: 32,
    color: '#fff',
    fontFamily: 'BebasNeue_400Regular',
    textAlign: 'center',
    marginBottom: 4,
  },
  subtitulo: {
    fontSize: 16,
    color: '#00BFFF',
    fontFamily: 'BebasNeue_400Regular',
    textAlign: 'center',
  },
  corFundo: {
    backgroundColor: "#050518",
    flex: 1,
    paddingTop: 16,
    paddingHorizontal: 16,
  },
  card: {
    backgroundColor: "#111",
    marginHorizontal: 0,
    marginVertical: 12,
    borderRadius: 12,
    elevation: 5,
  },
  nomeProduto: {
    color: "#000",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 4,
  },
  descProduto: {
    color: "#000",
    fontSize: 18,
    marginBottom: 8,
  },
  preco: {
    color: "#000",
    fontFamily: 'BebasNeue_400Regular',
    fontSize: 18,
    marginBottom: 12,
  },
  imagem: {
    width: "100%",
    height: 200,
    borderRadius: 12,
  },
  botaoAgendar: {
    backgroundColor: "#E63946",
    padding: 12,
    borderRadius: 10,
    alignSelf: "flex-end",
    marginTop: 8,
  },
  textoBotao: {
    color: "#fff",
    fontFamily: 'BebasNeue_400Regular',
    fontSize: 16,
    textAlign: "center",
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "#050518AA",
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    backgroundColor: "#111",
    width: "90%",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
  },
  imagemModal: {
    width: "100%",
    height: 200,
    borderRadius: 12,
    marginBottom: 16,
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

// Estilos para o modal (mantido para compatibilidade)
const modalStyles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  modalContent: {
    width: '85%',
    backgroundColor: '#111',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
  },
});

export { modalStyles };

