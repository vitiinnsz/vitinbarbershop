const lista_produtos = { 
    itens: {
        titulos: "Cortes, barbas, penteados, luzes e platinado – estilo é aqui!",
        lista: [
            {
                id: 1, 
                nome: "Corte",
                descricao: "Corte com degrade suave ou marcado, ideal pra qualquer estilo.",
                preco: 40,
                imagem: require('../../assets/Produtos/corte2.jpeg'),
                slider: [
                    require('../../assets/Produtos/corte3.jpeg'),
                    require('../../assets/Produtos/corte2.jpeg'),
                    require('../../assets/Produtos/corte1.jpeg'),
                ]
            },
            {
                id: 2, 
                nome: "Corte e Barba",
                descricao: "Corte tradicional, junto com a barba.",
                preco: 65,
                imagem: require('../../assets/Produtos/Corte_barba.jpg'),
                slider: [
                    require('../../assets/Produtos/Barba.jpeg'),
                    require('../../assets/Produtos/barba1.jpeg'),
                    require('../../assets/Produtos/barba2.jpeg'),
                ]
                
            },
            {
                id: 3, 
                nome: "Barba Completa",
                descricao: "Barba feita com navalha, toalha quente e finalização com balm.",
                preco: 35,
                imagem: require('../../assets/Produtos/Barba.jpeg'),
                slider: [
                    require('../../assets/Produtos/Barba.jpeg'),
                    require('../../assets/Produtos/barba1.jpeg'),
                    require('../../assets/Produtos/barba3.jpeg'),
                ]
            },
            {
                id: 4, 
                nome: "Penteado",
                descricao: "Finalização com pomada, escova e penteado pra eventos ou rolês.",
                preco: 50,
                imagem: require('../../assets/Produtos/Penteado.jpg'),
                slider: [
                    require('../../assets/Produtos/Penteado.jpg'),
                    require('../../assets/Produtos/penteado2.jpg'),
                ]
            },
            {
                id: 5, 
                nome: "Luzes",
                descricao: "Mechas claras aplicadas com técnica pra realçar o visual.",
                preco: 95,
                imagem: require('../../assets/Produtos/corte1.jpeg'),
                slider: [
                    require('../../assets/Produtos/luzes2.jpg'),
                    require('../../assets/Produtos/luzes1.jpg'),
                    require('../../assets/Produtos/Luzes.png'),
                    
                ]
            },
            {
                id: 6, 
                nome: "Platinado",
                descricao: "Descoloração e tonalização para um loiro platinado de impacto.",
                preco: 105,
                imagem: require('../../assets/Produtos/Nevou.jpg'),
                slider: [
                    require('../../assets/Produtos/Nevou.jpg'),
                    require('../../assets/Produtos/platinado1.jpg'),
                ]
            },
            {
                id: 7, 
                nome: "Corte Infantil",
                descricao: "Corte estiloso e rápido, com atenção especial para os pequenos.",
                preco: 25,
                imagem: require('../../assets/Produtos/Infantil.jpg'),
                slider: [
                    require('../../assets/Produtos/Infantil.jpg'),
                    require('../../assets/Produtos/infantil1.jpg'),
                    
                ]
            },
        ]
    }
};

export default lista_produtos;
