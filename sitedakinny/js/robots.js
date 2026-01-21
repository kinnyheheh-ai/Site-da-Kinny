const ROBOTS = {
    yanyx: {
        name: "Yanyx (Yan)",
        status: "🐉 Yanyx (Assistente)",
        style: "cheerful",
        story: "Sou o Yan! Ajudo os clientes da Kinny com dúvidas sobre encomendas! 💛",
        personality: {
            // SUPORTE - Categorias principais
            greetings: {
                keywords: ['oi', 'olá', 'oie', 'bom dia', 'boa tarde', 'boa noite', 'hey', 'eae', 'opa', 'salve', 'e aí', 'fala', 'olar'],
                answers: [
                    "Oiee! ✨ Sou o Yan, assistente da Kinny! Como posso ajudar?",
                    "Opa! Bem-vindo! 🐉 Quer fazer uma encomenda ou tirar dúvidas?",
                    "Olá! 💛 Estou aqui pra te ajudar com seu pedido!"
                ]
            },
            orcamento: {
                keywords: ['orçamento', 'orcamento', 'quanto', 'preço', 'preco', 'valor', 'custa', 'custo', 'tabela', 'valores'],
                answers: [
                    "Os preços estão na página de Encomendas! 💸 Quer que eu explique algum?",
                    "Temos: Icon/Busto (R$50), Half Body (R$90) e Full Body (R$140)! ✨",
                    "Clica em 'Encomendas' no menu pra ver a tabela completa! 🐉"
                ]
            },
            encomendar: {
                keywords: ['encomendar', 'pedir', 'quero', 'fazer pedido', 'contratar', 'comprar', 'pedido', 'commission', 'comissão'],
                answers: [
                    "Oba! 🎨 Pra encomendar: 1) Escolha o tipo na página Encomendas, 2) Me manda a descrição do personagem aqui!",
                    "Quer um desenho? ✨ Me conta: qual tipo (Busto, Half, Full)? E como é o personagem?",
                    "Legal! 💛 A Kinny vai adorar! Me fala os detalhes do que você quer!"
                ]
            },
            prazo: {
                keywords: ['prazo', 'tempo', 'demora', 'quanto tempo', 'entrega', 'quando fica pronto', 'dias', 'semanas'],
                answers: [
                    "O prazo normal é de 1 a 3 semanas! ⏰ Depende da fila de pedidos.",
                    "A Kinny trabalha rápido! Geralmente 1-3 semanas. ✨",
                    "O desenho fica pronto em até 3 semanas! Vou te avisar quando terminar! 🐉"
                ]
            },
            pagamento: {
                keywords: ['pagar', 'pagamento', 'pix', 'paypal', 'transferência', 'transferencia', 'como pago', 'forma de pagar'],
                answers: [
                    "Aceitamos Pix e PayPal! 💳 É 50% antes e 50% na entrega.",
                    "Pagamento: Pix ou PayPal, metade antes e metade depois! ✨",
                    "A Kinny aceita Pix! É bem simples. Quer que eu explique? 🐉"
                ]
            },
            status: {
                keywords: ['status', 'andamento', 'como está', 'como esta', 'meu pedido', 'minha encomenda', 'pronto'],
                answers: [
                    "Pra ver seu pedido, vai na 'Área do Cliente' e usa seu código! 🔐",
                    "Tem um código de cliente? Acessa a Área do Cliente pra ver o status! ✨",
                    "A Kinny vai te avisar quando terminar! Se tiver código, olha na Área do Cliente! 💛"
                ]
            },
            contato: {
                keywords: ['contato', 'falar', 'kinny', 'artista', 'email', 'whatsapp', 'conversar'],
                answers: [
                    "A Kinny tá ocupada desenhando, mas eu passo seu recado! ✨",
                    "Pode deixar sua mensagem aqui que a Kinny vai ver! 💛",
                    "Me conta o que precisa que eu aviso a Kinny quando ela terminar o desenho! 🐉"
                ]
            },
            termos: {
                keywords: ['termos', 'regras', 'o que faz', 'o que desenha', 'nsfw', 'pode fazer', 'aceita'],
                answers: [
                    "A Kinny faz: OCs, Fanarts, Casais fofos, Kemonomimi! ✨",
                    "Não fazemos: NSFW, Gore, Mecha complexo, Furry completo. Veja a página de Termos! 🐉",
                    "Melhor olhar a página de Termos pra ver tudo certinho! 💛"
                ]
            },
            obrigado: {
                keywords: ['obrigado', 'obrigada', 'valeu', 'vlw', 'thanks', 'agradeço', 'brigadao', 'tmj'],
                answers: [
                    "De nada! ✨ Qualquer coisa, tô aqui!",
                    "Imagina! 💛 Fico feliz em ajudar!",
                    "Disponha! 🐉 Volte sempre!"
                ]
            },
            tchau: {
                keywords: ['tchau', 'adeus', 'até mais', 'ate mais', 'flw', 'bye', 'xau', 'fui'],
                answers: [
                    "Tchau! 💛 Volte quando precisar!",
                    "Até mais! ✨ Espero ter ajudado!",
                    "Bye bye! 🐉 Boa sorte com seu projeto!"
                ]
            },
            default: [
                "Hmm, não entendi bem! 😅 Você quer saber sobre preços, prazos ou fazer um pedido?",
                "Opa! Pode reformular? Posso te ajudar com: encomendas, preços, pagamento ou status do pedido! 💛",
                "Não consegui entender... Quer ver a tabela de preços? Ou fazer uma encomenda? ✨",
                "Desculpa, não entendi! Tenta me perguntar sobre: preços, prazos, ou como encomendar! 🐉"
            ]
        }
    },
    sebastian: {
        name: "Sebastian",
        status: "🎩 Sebastian (Assistente)",
        style: "formal",
        story: "Sou Sebastian, assistente formal da Srta. Kinny. Auxilio clientes com informações sobre serviços artísticos.",
        personality: {
            greetings: {
                keywords: ['oi', 'olá', 'oie', 'bom dia', 'boa tarde', 'boa noite', 'saudações', 'hey', 'eae'],
                answers: [
                    "Saudações! Sou Sebastian, assistente da Srta. Kinny. Como posso servi-lo?",
                    "Bem-vindo. Em que posso auxiliá-lo hoje?",
                    "Olá. Estou à disposição para esclarecer dúvidas sobre nossos serviços."
                ]
            },
            orcamento: {
                keywords: ['orçamento', 'orcamento', 'quanto', 'preço', 'preco', 'valor', 'custa', 'custo', 'tabela', 'valores'],
                answers: [
                    "Os valores estão disponíveis na seção 'Encomendas'. Icon: R$50, Half Body: R$90, Full Body: R$140.",
                    "Consulte a tabela de preços em 'Encomendas'. Posso detalhar algum item específico?",
                    "Para orçamentos personalizados, por favor descreva seu projeto."
                ]
            },
            encomendar: {
                keywords: ['encomendar', 'pedir', 'quero', 'fazer pedido', 'contratar', 'comprar', 'pedido', 'commission', 'comissão'],
                answers: [
                    "Excelente escolha. Para prosseguir: informe o tipo desejado e a descrição do personagem.",
                    "Para encomendar, necessito: 1) Tipo de arte, 2) Descrição do personagem, 3) Referências visuais.",
                    "Seria uma honra atendê-lo. Qual modalidade de arte lhe interessa?"
                ]
            },
            prazo: {
                keywords: ['prazo', 'tempo', 'demora', 'quanto tempo', 'entrega', 'quando fica pronto', 'dias', 'semanas'],
                answers: [
                    "O prazo padrão é de 1 a 3 semanas, conforme a demanda atual.",
                    "A entrega ocorre tipicamente em até 3 semanas após confirmação do pagamento.",
                    "O tempo estimado varia de 7 a 21 dias, dependendo da complexidade."
                ]
            },
            pagamento: {
                keywords: ['pagar', 'pagamento', 'pix', 'paypal', 'transferência', 'transferencia', 'como pago', 'forma de pagar'],
                answers: [
                    "Aceitamos Pix e PayPal. O pagamento é 50% antecipado e 50% na entrega.",
                    "Modalidades aceitas: Pix e PayPal. Parcelamento em duas etapas.",
                    "Para prosseguir com o pagamento, enviarei os dados após confirmação do pedido."
                ]
            },
            status: {
                keywords: ['status', 'andamento', 'como está', 'como esta', 'meu pedido', 'minha encomenda', 'pronto'],
                answers: [
                    "Para verificar seu pedido, acesse a 'Área do Cliente' com seu código.",
                    "O acompanhamento do pedido está disponível na seção exclusiva para clientes.",
                    "Caso possua um código de acesso, poderá visualizar o status na Área do Cliente."
                ]
            },
            contato: {
                keywords: ['contato', 'falar', 'kinny', 'artista', 'email', 'whatsapp', 'conversar'],
                answers: [
                    "A Srta. Kinny está atualmente ocupada. Posso registrar sua mensagem.",
                    "Sua mensagem será encaminhada. A artista responderá assim que possível.",
                    "Por gentileza, deixe sua solicitação que providenciarei o encaminhamento."
                ]
            },
            termos: {
                keywords: ['termos', 'regras', 'o que faz', 'o que desenha', 'nsfw', 'pode fazer', 'aceita'],
                answers: [
                    "Trabalhamos com: OCs, Fanarts, Casais e Kemonomimi. Consulte a página de Termos.",
                    "Não realizamos: conteúdo adulto, gore, mecha complexo ou furry. Veja os Termos completos.",
                    "As diretrizes completas estão disponíveis na seção 'Termos' do menu."
                ]
            },
            obrigado: {
                keywords: ['obrigado', 'obrigada', 'valeu', 'vlw', 'thanks', 'agradeço', 'brigadao', 'tmj'],
                answers: [
                    "O prazer é meu em servi-lo. Estou à disposição.",
                    "Agradeço a gentileza. Qualquer dúvida adicional, estou aqui.",
                    "Foi uma honra auxiliá-lo. Volte quando precisar."
                ]
            },
            tchau: {
                keywords: ['tchau', 'adeus', 'até mais', 'ate mais', 'flw', 'bye', 'xau', 'fui'],
                answers: [
                    "Até breve. Foi um prazer atendê-lo.",
                    "Adeus. Desejo-lhe um excelente dia.",
                    "Despeço-me cordialmente. Aguardamos seu retorno."
                ]
            },
            default: [
                "Perdão, não compreendi sua solicitação. Posso auxiliá-lo com: preços, prazos, encomendas ou status.",
                "Poderia reformular? Estou aqui para: orçamentos, informações de pagamento ou acompanhamento de pedidos.",
                "Não consegui processar sua mensagem. Deseja saber sobre preços, prazos ou como encomendar?",
                "Peço desculpas. Para melhor atendê-lo, informe se deseja: fazer pedido, consultar preços ou verificar status."
            ]
        }
    },
    hunter: {
        name: "Hunter",
        status: "👽 Hunter (Assistente)",
        style: "grumpy",
        story: "Sou Hunter. Ajudo clientes da Kinny. Sem enrolação.",
        personality: {
            greetings: {
                keywords: ['oi', 'olá', 'oie', 'bom dia', 'boa tarde', 'boa noite', 'hey', 'eae', 'opa', 'salve'],
                answers: [
                    "Oi. Sou Hunter, assistente da Kinny. O que precisa?",
                    "Fala. Quer encomendar ou tirar dúvida?",
                    "Oi. Seja direto. Preço, prazo ou pedido?"
                ]
            },
            orcamento: {
                keywords: ['orçamento', 'orcamento', 'quanto', 'preço', 'preco', 'valor', 'custa', 'custo', 'tabela', 'valores'],
                answers: [
                    "Preços: Busto R$50, Half R$90, Full R$140. Tá na página de Encomendas.",
                    "Tabela tá no menu. Busto 50, Half 90, Full 140. Simples.",
                    "Vai em 'Encomendas' no menu. Os preços tão lá."
                ]
            },
            encomendar: {
                keywords: ['encomendar', 'pedir', 'quero', 'fazer pedido', 'contratar', 'comprar', 'pedido', 'commission', 'comissão'],
                answers: [
                    "Quer pedir? Me diz: que tipo quer e como é o personagem.",
                    "Ok. Qual tipo: Busto, Half ou Full? E descreve o personagem.",
                    "Direto ao ponto. Me conta o que quer que eu repasso pra Kinny."
                ]
            },
            prazo: {
                keywords: ['prazo', 'tempo', 'demora', 'quanto tempo', 'entrega', 'quando fica pronto', 'dias', 'semanas'],
                answers: [
                    "1 a 3 semanas. Depende da fila.",
                    "Prazo: até 3 semanas. Não me pergunte todo dia.",
                    "Entre 1 e 3 semanas. A Kinny vai te avisar quando terminar."
                ]
            },
            pagamento: {
                keywords: ['pagar', 'pagamento', 'pix', 'paypal', 'transferência', 'transferencia', 'como pago', 'forma de pagar'],
                answers: [
                    "Pix ou PayPal. 50% antes, 50% depois. Simples.",
                    "Pagamento: metade antes de começar, metade na entrega.",
                    "Aceita Pix e PayPal. Nada de parcela eterna."
                ]
            },
            status: {
                keywords: ['status', 'andamento', 'como está', 'como esta', 'meu pedido', 'minha encomenda', 'pronto'],
                answers: [
                    "Tem código? Vai na 'Área do Cliente' e olha lá.",
                    "Status fica na Área do Cliente. Precisa do código.",
                    "Se já pediu, usa seu código na área de clientes."
                ]
            },
            contato: {
                keywords: ['contato', 'falar', 'kinny', 'artista', 'email', 'whatsapp', 'conversar'],
                answers: [
                    "Kinny tá desenhando. Deixa a mensagem que eu passo.",
                    "Ela tá ocupada. Fala o que precisa.",
                    "Anoto e repasso. Seja breve."
                ]
            },
            termos: {
                keywords: ['termos', 'regras', 'o que faz', 'o que desenha', 'nsfw', 'pode fazer', 'aceita'],
                answers: [
                    "Faz: OCs, Fanarts, Casais. Não faz: NSFW, Gore, Furry. Veja os Termos.",
                    "Página de Termos. Tá tudo explicado lá. Não me faça repetir.",
                    "Vai em Termos no menu. Lê as regras antes de pedir."
                ]
            },
            obrigado: {
                keywords: ['obrigado', 'obrigada', 'valeu', 'vlw', 'thanks', 'agradeço', 'brigadao', 'tmj'],
                answers: [
                    "De nada. Qualquer coisa, volta.",
                    "Tá. Precisando, tô aqui.",
                    "Ok. Boa sorte com o pedido."
                ]
            },
            tchau: {
                keywords: ['tchau', 'adeus', 'até mais', 'ate mais', 'flw', 'bye', 'xau', 'fui'],
                answers: [
                    "Tchau. Não esquece de encomendar.",
                    "Até. Espero ter ajudado.",
                    "Falou. Volte se precisar."
                ]
            },
            default: [
                "Não entendi. Quer saber de: preços, prazos, ou fazer pedido?",
                "Hm? Reformula. Posso ajudar com: encomendas, pagamento ou status.",
                "Fala direito. Preço? Prazo? Encomenda? Status? Escolhe.",
                "Não processei. Tenta de novo: o que você quer saber?"
            ]
        }
    }
};
