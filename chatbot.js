const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function normalizar(texto) {
    return (texto || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}

const client = new Client({
    authStrategy: new LocalAuth()
});

const aguardandoRelatoCoordenacao = new Map();

client.on("qr", (qr) => {
    qrcode.generate(qr, { small: true });
});

client.on("ready", () => {
    console.log("WhatsApp Conectado!");
});

client.initialize();

client.on("message", async (message) => {
    try {
        // Ignora grupos
        const chat = await message.getChat();
        if (
            
             chat.isGroup ||
            chat.isStatus ||
            chat.isBroadcast ||
            message.from === "status@broadcast" ||
            message.fromMe

        ) return;

        const textoOriginal = (message.body || "").trim();
        const texto = normalizar(textoOriginal);

        const saudacoes = [
            "oi",
            "oii",
            "oiii",
            "ola",
            "olaa",
            "olaaa",
            "bom dia",
            "boa tarde",
            "boa noite",
            "hello",
            "hi",
            "hey",
            "menu"
        ];

        // =========================
        // FLUXO: AGUARDANDO RELATO
        // =========================
        if (aguardandoRelatoCoordenacao.has(message.from)) {
            const relato = textoOriginal;

            // Aqui você pode salvar o relato em banco, planilha, API, email etc.
            console.log(`Relato recebido de ${message.from}: ${relato}`);

            aguardandoRelatoCoordenacao.delete(message.from);

            await delay(1000);
            await chat.sendStateTyping();
            await delay(1500);

            await client.sendMessage(
                message.from,
                `✅ Sua solicitação foi registrada com sucesso.\n\n` +
                `ATENDIMENTO DA COORDENAÇÃO\n\n` +
                `Segunda - 17h às 21h\n` +
                `Terça - 8h30 às 17h\n` +
                `Quarta - 18h às 20h\n` +
                `Quinta - 13h às 17h\n` +
                `Sexta - 8h30 às 17h\n\n` +
                `PS: Não atendemos ligações\n\n` +
                `Ameliara Freire\n\n` +
                `A partir de agora, você não precisa enviar mais nada por aqui. ` +
                `A coordenação entrará em contato com você para confirmar o horário do atendimento.`
            );

            return;
        }

        // =========================
        // MENU PRINCIPAL
        // =========================
        if (saudacoes.some((s) => texto === s || texto.includes(s))) {
            await delay(1200);
            await chat.sendStateTyping();
            await delay(1200);

            await client.sendMessage(
                message.from,
                `Olá! Seja bem-vindo(a) ao atendimento da coordenação.\n\n` +
                `Escolha uma das opções abaixo:\n\n` +
                `1 - Embarque digital\n` +
                `2 - Colação de grau\n` +
                `3 - Atividades complementares\n` +
                `4 - Horário de atendimento da coordenação\n` +
                `5 - Estágio\n` +
                `6 - Dispensa de disciplina\n` +
                `7 - Alteração de matrícula\n` +
                `8 - Conceito (Problemas)\n` +
                `9 - Atestado (Faltas)\n` +
                `10 - Falar com a coordenação\n\n` +
                `Digite apenas o número da opção desejada.`
            );

            return;
        }

        // =========================
        // OPÇÃO 1 - EMBARQUE DIGITAL
        // =========================
        if (texto === "1") {
            await delay(1000);
            await chat.sendStateTyping();
            await delay(1200);

            await client.sendMessage(
                message.from,
                `📌 *Embarque digital*\n\n` +
                `Enviar email para a coordenação:\n` +
                `✉️ ameliaramiranda@pe.senac.br\n\n` +
                `No email, informe:\n` +
                `- Nome completo\n` +
                `- Turma\n` +
                `- Período\n` +
                `- Turno\n` +
                `- Relato da solicitação`
            );

            return;
        }

        // =========================
        // OPÇÃO 2 - COLAÇÃO DE GRAU
        // =========================
        if (texto === "2") {
            await delay(1000);
            await chat.sendStateTyping();
            await delay(1200);

            await client.sendMessage(
                message.from,
                `📌 *Colação de grau*\n\n` +
                `Enviar email para a secretaria:\n` +
                `✉️ secretariafac@pe.senac.br`
            );

            return;
        }

        // =========================
        // OPÇÃO 3 - ATIVIDADES COMPLEMENTARES
        // =========================
        if (texto === "3") {
            await delay(1000);
            await chat.sendStateTyping();
            await delay(1200);

            await client.sendMessage(
                message.from,
                `📌 *Atividades complementares*\n\n` +
                `Enviar email para a coordenação:\n` +
                `✉️ ameliaramiranda@pe.senac.br\n\n` +
                `Anexe ao email as declarações e/ou certificados.`
            );

            return;
        }

        // =========================
        // OPÇÃO 4 - HORÁRIO DA COORDENAÇÃO
        // =========================
        if (texto === "4") {
            await delay(1000);
            await chat.sendStateTyping();
            await delay(1200);

            await client.sendMessage(
                message.from,
                `📌 *ATENDIMENTO DA COORDENAÇÃO*\n\n` +
                `Segunda - 17h às 21h\n` +
                `Terça - 8h30 às 17h\n` +
                `Quarta - 18h às 20h\n` +
                `Quinta - 13h às 17h\n` +
                `Sexta - 8h30 às 17h\n\n` +
                `PS: Não atendemos ligações\n\n` +
                `Ameliara Freire`
            );

            return;
        }

        // =========================
        // OPÇÃO 5 - ESTÁGIO
        // =========================
        if (texto === "5") {
            await delay(1000);
            await chat.sendStateTyping();
            await delay(1200);

            await client.sendMessage(
                message.from,
                `📌 *Estágio*\n\n` +
                `Esse atendimento ainda será implementado.\n\n` +
                `Em breve, arquivos e orientações serão enviados ao estudante por aqui.`
            );

            return;
        }

        // =========================
        // OPÇÃO 6 - DISPENSA DE DISCIPLINA
        // =========================
        if (texto === "6") {
            await delay(1000);
            await chat.sendStateTyping();
            await delay(1200);

            await client.sendMessage(
                message.from,
                `📌 *Dispensa de disciplina*\n\n` +
                `1º e 2º período:\n` +
                `Enviar email para a secretaria:\n` +
                `✉️ secretariafac@pe.senac.br\n\n` +
                `3º ao 5º período:\n` +
                `Solicitar via portal.`
            );

            return;
        }

        // =========================
        // OPÇÃO 7 - ALTERAÇÃO DE MATRÍCULA
        // =========================
        if (texto === "7") {
            await delay(1000);
            await chat.sendStateTyping();
            await delay(1200);

            await client.sendMessage(
                message.from,
                `📌 *Alteração de matrícula*\n\n` +
                `1º e 2º período:\n` +
                `Enviar email para a secretaria:\n` +
                `✉️ secretariafac@pe.senac.br\n\n` +
                `3º ao 5º período:\n` +
                `Solicitar via portal.`
            );

            return;
        }

        // =========================
        // OPÇÃO 8 - CONCEITO / PROBLEMAS
        // =========================
        if (texto === "8") {
            await delay(1000);
            await chat.sendStateTyping();
            await delay(1200);

            await client.sendMessage(
                message.from,
                `📌 *Conceito (Problemas)*\n\n` +
                `Enviar email para a coordenação:\n` +
                `✉️ ameliaramiranda@pe.senac.br\n\n` +
                `No email, informe:\n` +
                `- Nome completo\n` +
                `- Turma\n` +
                `- Período\n` +
                `- Turno\n` +
                `- Nome da unidade curricular\n` +
                `- Nome do docente`
            );

            return;
        }

        // =========================
        // OPÇÃO 9 - ATESTADO / FALTAS
        // =========================
        if (texto === "9") {
            await delay(1000);
            await chat.sendStateTyping();
            await delay(1200);

            await client.sendMessage(
                message.from,
                `📌 *Atestado (Faltas)*\n\n` +
                `Enviar email para a coordenação:\n` +
                `✉️ ameliaramiranda@pe.senac.br`
            );

            return;
        }

        // =========================
        // OPÇÃO 10 - FALAR COM A COORDENAÇÃO
        // =========================
        if (texto === "10") {
            aguardandoRelatoCoordenacao.set(message.from, true);

            await delay(1000);
            await chat.sendStateTyping();
            await delay(1200);

            await client.sendMessage(
                message.from,
                `📌 *Falar com a coordenação*\n\n` +
                `Por favor, envie uma mensagem com um breve relato explicando do que se trata a sua solicitação.\n\n` +
                `Assim que você enviar, registraremos o pedido e a coordenação entrará em contato para confirmar o horário do atendimento.`
            );

            return;
        }

        // =========================
        // RESPOSTA PADRÃO
        // =========================
        await delay(1000);
        await chat.sendStateTyping();
        await delay(1200);

        await client.sendMessage(
            message.from,
            `Não entendi sua mensagem.\n\n` +
            `Digite *menu* ou escolha uma das opções abaixo:\n\n` +
            `1 - Embarque digital\n` +
            `2 - Colação de grau\n` +
            `3 - Atividades complementares\n` +
            `4 - Horário de atendimento da coordenação\n` +
            `5 - Estágio\n` +
            `6 - Dispensa de disciplina\n` +
            `7 - Alteração de matrícula\n` +
            `8 - Conceito (Problemas)\n` +
            `9 - Atestado (Faltas)\n` +
            `10 - Falar com a coordenação`
        );

    } catch (error) {
        console.error("Erro ao processar mensagem:", error);
    }
});