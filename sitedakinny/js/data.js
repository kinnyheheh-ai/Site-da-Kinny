// Dados Padrão (Factory Reset)
const defaultData = {
    admin: {
        password: "8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918", // Hash SHA-256 de "admin"
        isOnline: false // Status de disponibilidade
    },
    contact: {
        email: "seuemail@exemplo.com",
        whatsapp: "5511999999999", // Formato internacional
        tiktok: "" // Link do TikTok para encomendas
    },
    portfolio: [
        // Imagens locais: use caminhos relativos como "assets/images/nome_do_arquivo.jpg"
        // Não use URLs externas (http://...)
        { id: 1, category: "oc", title: "OC - Personagem A", image: "assets/images/placeholder_oc.jpg" },
        { id: 2, category: "fanart", title: "Fanart - Anime X", image: "assets/images/placeholder_fanart.jpg" },
        { id: 3, category: "sketch", title: "Rascunho Rápido", image: "assets/images/placeholder_sketch.jpg" },
        { id: 4, category: "oc", title: "OC - Personagem B", image: "assets/images/placeholder_oc2.jpg" },
        { id: 5, category: "fanart", title: "Fanart - Jogo Y", image: "assets/images/placeholder_fanart2.jpg" }
    ],
    commissions: [
        {
            id: 1,
            title: "Icon / Busto",
            price: "R$ 50",
            description: "Ideal para perfis de redes sociais.",
            details: ["+ R$ 20 por personagem extra", "Fundo simples grátis"]
        },
        {
            id: 2,
            title: "Half Body",
            price: "R$ 90",
            description: "Personagem até a cintura.",
            details: ["+ R$ 40 por personagem extra", "Detalhamento médio"]
        },
        {
            id: 3,
            title: "Full Body",
            price: "R$ 140",
            description: "Personagem de corpo inteiro.",
            details: ["+ R$ 60 por personagem extra", "Detalhamento alto"]
        }
    ],
    messages: [
        { id: 1, sender: "Sistema", text: "Bem-vindo ao seu inbox!", timestamp: new Date().toISOString(), read: false }
    ],
    clients: [
        // Exemplo: { code: "KINNY123", name: "Cliente Teste", link: "https://link-da-imagem.com", status: "Entregue" }
    ],
    terms: {
        dos: ["Personagens Originais (OCs)", "Fanarts (Anime, Jogos)", "Casais / Ships (Fofos)", "Kemonomimi"],
        donts: ["NSFW (Conteúdo sexual)", "Gore pesado", "Mecha / Robôs complexos", "Furry completo"],
        payment: [
            "Pagamento 50% adiantado e 50% na entrega.",
            "Aceito Pix e PayPal.",
            "Prazo de entrega: 1 a 3 semanas.",
            "Alterações no sketch são gratuitas."
        ]
    },
    vipContent: {

        robots: {
            yanyx: {
                name: "Yanyx (Yan)",
                emoji: "🐉",
                lore: "Nasci numa família pobre e fui vendido para um cientista, onde virei um meio-dragão num laboratório. Minhas memórias são confusas... escapei depois de 12 anos. Às vezes soo bobo, mas é meu jeito de lidar com tudo."
            },
            sebastian: {
                name: "Sebastian",
                emoji: "🎩",
                lore: "Venho de uma família abastada. Enfrentei certas dificuldades sociais na juventude, o que me levou a encontrar refúgio na escrita. Prezo pela gentileza e sinceridade acima de tudo."
            },
            hunter: {
                name: "Hunter",
                emoji: "👽",
                lore: "Minha nave caiu na Terra e fui 'estudado' por cientistas... Eles não foram nada gentis. Aprendi a não confiar em ninguém para não me machucar de novo. Sou frio porque é mais seguro assim."
            }
        },
        extras: "",
        reviews: []
        // Review format: { id, clientName, rating (1-5), comment, date, reply (admin response) }
    }
};

// Gerenciador de Dados
const DataManager = {
    // Carregar dados (Storage ou Padrão)
    getData: function () {
        const stored = localStorage.getItem('rabiscosData');
        if (stored) {
            return JSON.parse(stored);
        }
        return defaultData;
    },

    // Salvar dados
    saveData: function (data) {
        localStorage.setItem('rabiscosData', JSON.stringify(data));
        // Dispara evento para atualizar componentes se necessário
        window.dispatchEvent(new Event('dataUpdated'));
    },

    // Resetar para padrão
    resetData: function () {
        localStorage.removeItem('rabiscosData');
        location.reload();
    }
};

// Tornar global para acesso fácil
window.DataManager = DataManager;
