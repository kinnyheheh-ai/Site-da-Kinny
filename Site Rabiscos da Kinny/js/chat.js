document.addEventListener('DOMContentLoaded', () => {
    // Remover antigas instâncias se necessário
    const oldRobot = document.getElementById('robot-guide');
    if (oldRobot) oldRobot.remove();

    // Evita duplicar se mudar de página
    if (document.querySelector('.chat-widget')) return;

    // --- Definição das Personalidades ---
    // --- Definição das Personalidades ---
    // (Definidas em js/robots.js)
    if (typeof ROBOTS === 'undefined') {
        console.error("Erro: js/robots.js não foi carregado!");
        return;
    }

    // Selecionar um robô aleatório
    const robotKeys = Object.keys(ROBOTS);
    const selectedRobotKey = robotKeys[Math.floor(Math.random() * robotKeys.length)];
    const currentRobot = ROBOTS[selectedRobotKey];

    // Criar elementos do Chat
    const chatContainer = document.createElement('div');
    chatContainer.className = 'chat-widget';
    // Adiciona classe de estilo do robô se quiser customizar cores depois
    chatContainer.classList.add(`robot-${currentRobot.style}`);

    // Pegar dados para link do TikTok
    const siteData = window.DataManager ? window.DataManager.getData() : {};
    const tiktokLink = siteData.contact?.tiktok || '';

    // Mensagem de boas-vindas com link de encomenda
    const welcomeMessage = tiktokLink
        ? `Oioi! 💛 Quer fazer uma encomenda? <a href="${tiktokLink}" target="_blank" style="color: white; text-decoration: underline; font-weight: bold;">Clica aqui pra falar comigo no TikTok!</a>`
        : currentRobot.personality.greetings.answers[0];

    chatContainer.innerHTML = `
        <div class="chat-window" id="chat-window">
            <div class="chat-header" id="chat-header">
                <span id="chat-status-text">${currentRobot.status}</span>
                <button class="close-chat">_</button>
            </div>
            <div class="chat-messages" id="chat-history">
                <div class="msg bot">
                    <p>${welcomeMessage}</p>
                </div>
            </div>
            <div class="chat-input-area">
                <input type="text" id="chat-input" placeholder="Digite sua mensagem...">
                <button id="send-btn">➤</button>
            </div>
        </div>
        <div class="chat-toggle-btn" id="chat-toggle">
            💛
            <div class="notification-badge" id="chat-badge" style="display:none">!</div>
        </div>
    `;

    document.body.appendChild(chatContainer);

    // Estilos Inline
    const style = document.createElement('style');
    style.textContent = `
        .chat-widget { position: fixed; bottom: 20px; right: 20px; z-index: 9999; font-family: 'Nunito', sans-serif; }
        .chat-toggle-btn { 
            width: 60px; height: 60px; background: #FFB7B2; border-radius: 50%; 
            display: flex; align-items: center; justify-content: center; font-size: 30px; 
            cursor: pointer; box-shadow: 0 4px 10px rgba(0,0,0,0.2); transition: transform 0.3s;
            border: 3px solid white;
        }
        .chat-toggle-btn:hover { transform: scale(1.1); }
        .chat-window { 
            display: none; width: 300px; height: 400px; background: white; 
            border-radius: 15px; box-shadow: 0 10px 25px rgba(0,0,0,0.2); 
            flex-direction: column; overflow: hidden; margin-bottom: 80px;
            position: absolute; bottom: 0; right: 0;
            border: 2px solid #FFB7B2;
        }
        .chat-window.active { display: flex; }
        .chat-header { 
            background: #FFB7B2; color: white; padding: 10px 15px; font-weight: bold; 
            display: flex; justify-content: space-between; align-items: center;
        }
        .chat-header.online { background: #4CAF50; } /* Cor verde quando online */
        
        .close-chat { background: none; border: none; color: white; font-weight: bold; cursor: pointer; font-size: 1.2rem; }
        .chat-messages { flex: 1; padding: 15px; overflow-y: auto; background: #fffcf5; display: flex; flex-direction: column; gap: 10px; }
        .msg { max-width: 80%; padding: 8px 12px; border-radius: 15px; font-size: 0.9rem; line-height: 1.4; }
        .msg.bot { background: #FFB7B2; color: white; align-self: flex-start; border-bottom-left-radius: 2px; }
        .msg.user { background: #A2E1DB; color: #333; align-self: flex-end; border-bottom-right-radius: 2px; }
        .msg.admin { background: #4CAF50; color: white; align-self: flex-start; border-bottom-left-radius: 2px; } /* Adm fala */
        
        .chat-input-area { padding: 10px; border-top: 1px solid #eee; display: flex; gap: 5px; }
        .chat-input-area input { flex: 1; padding: 8px; border: 1px solid #ddd; border-radius: 20px; outline: none; }
        .chat-input-area button { background: #FFB7B2; border: none; color: white; width: 35px; height: 35px; border-radius: 50%; cursor: pointer; display:flex; align-items:center; justify-content:center; }
        
        .notification-badge {
            position: absolute; top: 0; right: 0; width: 20px; height: 20px; background: red; color: white; border-radius: 50%;
            font-size: 12px; display: flex; align-items: center; justify-content: center; font-weight: bold; border: 2px solid white;
        }
    `;
    document.head.appendChild(style);

    // Referências
    const toggleBtn = document.getElementById('chat-toggle');
    const chatWindow = document.getElementById('chat-window');
    const header = document.getElementById('chat-header');
    const headerText = document.getElementById('chat-status-text');
    const closeChat = document.querySelector('.close-chat');
    const sendBtn = document.getElementById('send-btn');
    const input = document.getElementById('chat-input');
    const history = document.getElementById('chat-history');
    const badge = document.getElementById('chat-badge');

    let isKinnyOnline = false;
    let lastMsgCount = 0;

    // Toggle
    toggleBtn.addEventListener('click', () => {
        chatWindow.classList.toggle('active');
        badge.style.display = 'none';
        if (chatWindow.classList.contains('active')) {
            input.focus();
            history.scrollTop = history.scrollHeight;
        }
    });

    closeChat.addEventListener('click', () => {
        chatWindow.classList.remove('active');
    });

    // --- UI Helper: Atualizar aparência do robô ---
    function setBotAppearance() {
        if (!isKinnyOnline) {
            header.classList.remove('online');
            headerText.textContent = currentRobot.status;
            // Atualiza o emoji no botão flutuante se necessário
            // O botão tem "💛" fixo no HTML original, vamos mudar para o emoji do robô se quiser?
            // Mas o request pediu "emoji no chat header". O botão flutuante pode ficar amarelo 💛 ou mudar.
            // Vamos manter o botão 💛 original por enquanto ou por o emoji do robô?
            // O código antigo tentava por avatar. Vamos por apenas o 💛 padrão para simplificar, ou o status.
        }
    }

    // --- Helper ---
    function addMessage(text, type) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `msg ${type}`;
        msgDiv.innerHTML = `<p>${text}</p>`;
        history.appendChild(msgDiv);
        history.scrollTop = history.scrollHeight;
    }

    // Inicializar mensagem do bot se vazio
    if (history.children.length === 0 || (history.children.length === 1 && history.querySelector('.bot'))) {
        history.innerHTML = '';
        // Pegar greeting aleatório da personalidade
        const greetings = currentRobot.personality.greetings.answers;
        const randGreeting = greetings[Math.floor(Math.random() * greetings.length)];
        addMessage(randGreeting, 'bot');
    }

    // Enviar mensagem
    function handleSend() {
        const text = input.value.trim();
        if (!text) return;

        addMessage(text, 'user');
        input.value = '';

        // Salvar
        const data = window.DataManager ? window.DataManager.getData() : {};
        if (!data.messages) data.messages = [];
        data.messages.push({
            id: Date.now(),
            sender: "Visitante",
            text: text,
            timestamp: new Date().toISOString(),
            read: false
        });
        window.DataManager.saveData(data);

        // Lógica de Resposta
        if (isKinnyOnline) {
            // Se online, não responde nada automático. Espera polling.
        } else {
            // Offline: Robô responde com "IA" simples
            setTimeout(() => {
                const lowerText = text.toLowerCase();
                let selectedCategory = 'default';

                // Verificar keywords
                // Iterar sobre as chaves da personalidade (greetings, storm, prices, etc)
                // Excluindo 'default' da iteração de keywords
                for (const category in currentRobot.personality) {
                    if (category === 'default') continue;

                    const data = currentRobot.personality[category];
                    // data.keywords é array de strings
                    if (data.keywords && data.keywords.some(k => lowerText.includes(k))) {
                        selectedCategory = category;
                        break; // Encontrou um match, para
                        // (Poderia ter lógica de prioridade, mas break serve por enquanto)
                    }
                }

                // Escolher resposta aleatória da categoria selecionada
                const options = selectedCategory === 'default'
                    ? currentRobot.personality.default
                    : currentRobot.personality[selectedCategory].answers;

                const finalResponse = options[Math.floor(Math.random() * options.length)];
                addMessage(finalResponse, 'bot');
            }, 1000);
        }
    }

    sendBtn.addEventListener('click', handleSend);
    input.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleSend(); });

    // --- Polling (Coração do Chat Live) ---
    setInterval(() => {
        if (!window.DataManager) return;
        const data = window.DataManager.getData();

        // 1. Checar Status
        isKinnyOnline = data.admin && data.admin.isOnline;
        if (isKinnyOnline) {
            header.classList.add('online');
            headerText.textContent = "👩‍🎨 Kinny (Online)";
        } else {
            header.classList.remove('online');
            headerText.textContent = currentRobot.status;
        }

        // 2. Checar Novas Mensagens (da Kinny)
        const allMsgs = data.messages || [];

        // Se houver mais mensagens que antes, verificar quais são novas
        if (allMsgs.length > lastMsgCount) {
            // Pegar apenas as novas
            const newMsgs = allMsgs.slice(lastMsgCount);

            newMsgs.forEach(msg => {
                // Se for da Kinny, mostra no chat
                if (msg.sender === "Kinny") {
                    addMessage(msg.text, 'admin');
                    if (!chatWindow.classList.contains('active')) {
                        badge.style.display = 'flex';
                    }
                }
                // Se for do Visitante, ja mostrei qdo enviei, ignora
            });

            lastMsgCount = allMsgs.length;
        }

    }, 2000); // Checa a cada 2 seg
    // Expor função global para abrir o chat com mensagem
    window.openChatWithMessage = function (message) {
        if (!chatWindow.classList.contains('active')) {
            chatWindow.classList.add('active');
            badge.style.display = 'none';
        }
        input.value = message;
        input.focus();
        // Opcional: Auto-enviar? 
        // handleSend(); 
    };
});
