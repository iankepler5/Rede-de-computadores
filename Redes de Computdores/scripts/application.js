// =========================
// Identificação do usuário
// =========================
const inputName = prompt("Digite o nome do usuário:");
const USER_NAME = inputName ? inputName : "Visitante";

const userDisplay = document.querySelector(".user");
if (userDisplay) {
    userDisplay.textContent = `Usuário: ${USER_NAME}`;
}

// =========================
// Elementos principais
// =========================
const reqInput = document.querySelector(".text-input");
const btnEnviar = document.querySelector(".request-btn");
const responseH1 = document.querySelector(".protocol-response");
const emailForm = document.querySelector(".email-form");

// Ativa/desativa botão
reqInput.addEventListener("input", () => {
    if (reqInput.value.length > 0) {
        btnEnviar.classList.add("active");
    } else {
        btnEnviar.classList.remove("active");
    }
});

// =========================
// Identificação de Protocolo (CHAT, SITES, E-MAIL)
// =========================
btnEnviar.addEventListener("click", (event) => {
    event.preventDefault();

    const rawValue = reqInput.value.trim();
    if (rawValue === "") return;

    const value = rawValue.toLowerCase();
    const timestampAtual = new Date().toLocaleTimeString();

    // 3. IMPLEMENTAÇÃO: E-MAIL (Se contiver @)
    if (value.includes("@")) {
        responseH1.textContent = "SMTP/POP";
        if (emailForm) {
            emailForm.classList.remove("hidden");
        }
    } 
    // 1. IMPLEMENTAÇÃO: CHAT (Se começar com ws:// ou wss://)
    else if (value.startsWith("ws://") || value.startsWith("wss://")) {
        if (emailForm) emailForm.classList.add("hidden");
        responseH1.textContent = "WEBSOCKET";

        const dadosChat = {
            tipo: 'chat',
            usuario: USER_NAME,
            mensagem: rawValue,
            protocolo: 'WEBSOCKET',
            timestamp: timestampAtual
        };

        console.log("Camada de Aplicação → Dados de CHAT criados:", dadosChat);
        camadaApresentacao(dadosChat); // Envia para criptografia
    } 
    // 2. IMPLEMENTAÇÃO: SITES (Se for uma URL/Site)
    else if (value.startsWith("http") || value.includes("www") || value.includes(".com") || value.includes(".br")) {
        if (emailForm) emailForm.classList.add("hidden");
        responseH1.textContent = "HTTP/HTTPS";

        const dadosSite = {
            tipo: "http_request",
            metodo: "GET",
            hostIP: "192.168.0.1", // IP simulado do servidor
            protocolo: "HTTP/HTTPS",
            usuario: USER_NAME,
            timestamp: timestampAtual
        };

        console.log("Camada de Aplicação → Dados de SITE criados:", dadosSite);
        camadaApresentacao(dadosSite); // Envia para criptografia
    } 
    else {
        responseH1.textContent = "Protocolo não identificado";
    }

    reqInput.value = "";
    btnEnviar.classList.remove("active");
});

// Envio do formulário de E-MAIL
if (emailForm) {
    emailForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const dadosEmail = {
            remetente: document.querySelector("#remetente").value,
            destinatario: document.querySelector("#destinatario").value,
            assunto: document.querySelector("#assunto").value,
            corpo: document.querySelector("#corpo").value,
            protocolo: document.querySelector("#protocolo").value,
            timestamp: new Date().toLocaleTimeString()
        };

        console.log("Camada de Aplicação → Dados de E-MAIL criados:", dadosEmail);
        camadaApresentacao(dadosEmail);

        emailForm.reset();
        document.querySelector("#protocolo").value = "SMTP";
        emailForm.classList.add("hidden");
    });
}

// =========================
// 4. IMPLEMENTAÇÃO: ARQUIVOS
// =========================
const inputFile = document.querySelector("#arquivo");
if (inputFile) {
    inputFile.addEventListener("change", () => {
        if (inputFile.files.length > 0) {
            const file = inputFile.files[0];
            const extensao = file.name.split('.').pop();

            const dadosArquivo = {
                nomeArquivo: file.name,
                formato: extensao.toUpperCase(),
                remetente: USER_NAME,
                protocolo: 'FTP',
                timestamp: new Date().toLocaleTimeString()
            };

            console.log("Camada de Aplicação → Dados de ARQUIVO criados:", dadosArquivo);
            camadaApresentacao(dadosArquivo);
        }
    });
}