document.addEventListener("DOMContentLoaded", () => {
    const dadosString = localStorage.getItem("dadosCriptografados");
    const dadosBox = document.querySelector(".dados-box");

    if (dadosString && dadosBox) {
        const dadosCriptografados = JSON.parse(dadosString);
        
        // Limpa o conteúdo fixo antigo da caixa
        dadosBox.innerHTML = "";

        // Mapeia os nomes internos para nomes bonitos na tela
        const nomesCampos = {
            tipo: "Tipo de Requisição",
            usuario: "Usuário",
            mensagem: "Mensagem Enviada",
            protocolo: "Protocolo de Rede",
            timestamp: "Horário (Timestamp)",
            metodo: "Método HTTP",
            hostIP: "IP de Destino (Host)",
            remetente: "Remetente",
            destinatario: "Destinatário",
            assunto: "Assunto do E-mail",
            corpo: "Corpo da Mensagem",
            nomeArquivo: "Nome do Arquivo",
            formato: "Formato/Extensão"
        };

        // Monta os parágrafos dinamicamente na tela
        for (let chave in dadosCriptografados) {
            const label = nomesCampos[chave] || chave;
            const valor = dadosCriptografados[chave];

            const p = document.createElement("p");
            p.innerHTML = `<strong>${label}:</strong> <span>${valor}</span>`;
            dadosBox.appendChild(p);
        }

        console.log("Dados da estrutura exibidos com sucesso!");
    } else {
        if (dadosBox) dadosBox.innerHTML = "<p>Nenhum dado encontrado no localStorage.</p>";
    }
});