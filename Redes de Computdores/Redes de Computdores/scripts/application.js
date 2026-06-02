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


// =========================
// Ativa/desativa botão
// =========================
reqInput.addEventListener("input", () => {

    if (reqInput.value.length > 0) {
        btnEnviar.classList.add("active");
    } else {
        btnEnviar.classList.remove("active");
    }

});


// =========================
// Identificação de protocolo
// =========================
btnEnviar.addEventListener("click", (event) => {

    event.preventDefault();

    const rawValue = reqInput.value.trim();
    const value = rawValue.toLowerCase();

    if (value === "") return;

    let protocolo = "";

    // SMTP / POP
    if (value.includes("@")) {

        protocolo = "SMTP/POP";

        if (emailForm) {
            emailForm.classList.remove("hidden");
        }

    } else {

        if (emailForm) {
            emailForm.classList.add("hidden");
        }

        // WEBSOCKET
        if (
            value.startsWith("ws://") ||
            value.startsWith("wss://")
        ) {

            protocolo = "WEBSOCKET";

        }

        // HTTP / HTTPS
        else if (
            value.startsWith("http") ||
            value.includes("www") ||
            value.includes(".com") ||
            value.includes(".br")
        ) {

            protocolo = "HTTP/HTTPS";

        }

        else {

            protocolo =
                "Protocolo não identificado";

        }

    }

    responseH1.textContent = protocolo;

    reqInput.value = "";
    btnEnviar.classList.remove("active");

});


// =========================
// Envio formulário SMTP
// Camada de Aplicação
// =========================
if (emailForm) {

    emailForm.addEventListener("submit", (event) => {

        event.preventDefault();

        // Dados originais (limpos)
        const dadosEmail = {

            remetente:
                document.querySelector("#remetente")
                    .value,

            destinatario:
                document.querySelector("#destinatario")
                    .value,

            assunto:
                document.querySelector("#assunto")
                    .value,

            corpo:
                document.querySelector("#corpo")
                    .value,

            protocolo:
                document.querySelector("#protocolo")
                    .value

        };

        console.log(
            "Camada de Aplicação → Dados limpos:",
            dadosEmail
        );

        // Envia para a camada de apresentação
        camadaApresentacao(dadosEmail);

        responseH1.textContent =
            "Dados enviados para camada de apresentação";

        // Limpa formulário
        emailForm.reset();

        document.querySelector("#protocolo")
            .value = "SMTP";

        emailForm.classList.add("hidden");

    });

}


// =========================
// Upload de arquivo
// =========================
const inputFile =
    document.querySelector("#arquivo");

inputFile.addEventListener("change", () => {

    if (inputFile.files.length > 0) {

        const file =
            inputFile.files[0];

        alert(file.name);

    }

});