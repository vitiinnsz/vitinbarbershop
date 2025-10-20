import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    listaContainer: {
        flex: 1,
        backgroundColor: "#111", // mesmo fundo escuro do app
        paddingTop: 10,
    },
    cardContainer: {
        width: '50%',
        padding: 5,
    },
    card: {
        backgroundColor: "#1A1A1A", // card um pouco mais claro que o fundo
        borderRadius: 20, // cantos arredondados estilo moderno
        padding: 12,
        alignItems: "center",
        marginBottom: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 5,
    },
    imagem: {
        width: '100%',
        height: 120,
        borderRadius: 15,
        marginBottom: 8,
    },
    nomeProduto: {
        color: "#fff", // texto branco
        fontWeight: "bold",
        fontSize: 18,
        textAlign: "center",
        marginBottom: 5,
    },
    titulo: {
        fontSize: 28,
        color: "#fff", // branco consistente
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 12,
    },
    textoLista: {
        fontSize: 16,
        color: "#fff",
        paddingHorizontal: 20,
        paddingBottom: 15,
    },
    botaoApagar: {
        paddingVertical: 14,
        width: '60%',
        backgroundColor: "#1A1A1A", // escuro, contraste com o fundo
        borderRadius: 50, // arredondado estilo moderno
        borderWidth: 2,
        borderColor: "#00BFFF", // detalhe azul
        alignSelf: 'center',
        marginVertical: 12,
        alignItems: "center",
        justifyContent: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 5,
    },
    textoBotaoApagar: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "bold",
        letterSpacing: 1,
    }
});

export default styles;
