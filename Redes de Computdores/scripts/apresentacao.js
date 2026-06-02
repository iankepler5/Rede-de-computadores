const CHAVE_CRIPTOGRAFIA = 3;

function criptografarCesar(texto, deslocamento) {
    if (!texto) return "";
    return texto.split("").map(caractere => {
        const codigo = caractere.charCodeAt(0);
        if (codigo >= 65 && codigo <= 90) {
            return String.fromCharCode(((codigo - 65 + deslocamento) % 26) + 65);
        }
        if (codigo >= 97 && codigo <= 122) {
            return String.fromCharCode(((codigo - 97 + deslocamento) % 26) + 97);
        }
        if (codigo >= 48 && codigo <= 57) {
            return String.fromCharCode(((codigo - 48 + deslocamento) % 10) + 48);
        }
        return caractere;
    }).join("");
}

function camadaApresentacao(dadosLimpos) {
    const dadosCriptografados = {};

    // Criptografa dinamicamente as chaves do objeto recebido
    for (let chave in dadosLimpos) {
        // Evita criptografar metadados que devem ser legíveis na rede (protocolo, formato, data)
        if (['protocolo', 'timestamp', 'tipo', 'metodo', 'formato', 'hostIP'].includes(chave)) {
            dadosCriptografados[chave] = dadosLimpos[chave];
        } else {
            dadosCriptografados[chave] = criptografarCesar(dadosLimpos[chave], CHAVE_CRIPTOGRAFIA);
        }
    }

    console.log("Camada de Apresentação → Dados criptografados dinamicamente:", dadosCriptografados);

    localStorage.setItem("dadosCriptografados", JSON.stringify(dadosCriptografados));
    window.location.href = "resultado.html";
}