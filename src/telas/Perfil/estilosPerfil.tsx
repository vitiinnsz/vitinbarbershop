import { StyleSheet } from "react-native";

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050518',
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  
  cardContainer: {
    marginTop: 20,
    backgroundColor: '#050518',
    borderRadius: 12,
    padding: 16,
    width: '90%',
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },

  camera: {
    width: '100%',
    height: 250,
    borderRadius: 12,
    alignSelf: 'center',
    marginBottom: 16,
  },

  cameraContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },

  cameraVirarBotao: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 8,
  },

  text: {
    fontSize: 18,
    marginLeft: 10,
    color: 'white',
    fontFamily: 'BebasNeue_400Regular',
  },

  input: {
    width: '100%',
    fontSize: 16,
    backgroundColor: '#fff',
    color: '#000',
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
  },

  message: {
    textAlign: 'center',
    color: 'red',
    fontSize: 16,
    marginTop: 8,
    fontFamily: 'BebasNeue_400Regular',
  },

  // 🔽 Adicionando os estilos dos dois botões:
  botaoLogin: {
    backgroundColor: '#E63946',
    paddingVertical: 14,
    borderRadius: 10,
    width: '80%',
    alignSelf: 'center',
    marginTop: 40,
    marginBottom: 16,
  },

  botaoCriarConta: {
    borderColor: '#E63946',
    borderWidth: 2,
    paddingVertical: 14,
    borderRadius: 10,
    width: '80%',
    alignSelf: 'center',
  },

  textoBotao: {
    color: 'white',
    fontSize: 18,
    textAlign: 'center',
    fontFamily: 'BebasNeue_400Regular',
  },

  botaoSalvar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#2196f3', 
        padding: 10,
        borderRadius: 8,
        marginTop: 8,
    },
});

export default Styles;