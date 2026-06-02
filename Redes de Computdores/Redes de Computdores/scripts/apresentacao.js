// =========================
// Camada de Apresentação
// Modelo OSI
// =========================

// Chave da cifra de César
const CHAVE_CRIPTOGRAFIA = 3;


// =========================
// Criptografia César
// =========================
function criptografarCesar(texto, deslocamento) {

    return texto.split("").map(caractere => {

        const codigo =
            caractere.charCodeAt(0);

        // Letras maiúsculas
        if (codigo >= 65 && codigo <= 90) {

            return String.fromCharCode(
                ((codigo - 65 + deslocamento) % 26)
                + 65
            );

        }

        // Letras minúsculas
        if (codigo >= 97 && codigo <= 122) {

            return String.fromCharCode(
                ((codigo - 97 + deslocamento) % 26)
                + 97
            );

        }

        // Números
        if (codigo >= 48 && codigo <= 57) {

            return String.fromCharCode(
                ((codigo - 48 + deslocamento) % 10)
                + 48
            );

        }

        // Mantém caracteres especiais
        return caractere;

    }).join("");

}


// =========================
// Camada de apresentação
// =========================
function camadaApresentacao(dadosLimpos) {

    const dadosCriptografados = {

        remetente:
            criptografarCesar(
                dadosLimpos.remetente,
                CHAVE_CRIPTOGRAFIA
            ),

        destinatario:
            criptografarCesar(
                dadosLimpos.destinatario,
                CHAVE_CRIPTOGRAFIA
            ),

        assunto:
            criptografarCesar(
                dadosLimpos.assunto,
                CHAVE_CRIPTOGRAFIA
        ),
           

        corpo:
            criptografarCesar(
                dadosLimpos.corpo,
                CHAVE_CRIPTOGRAFIA
            ),

        protocolo:
            dadosLimpos.protocolo

    };


    // Console
    console.log(
        "Camada de Apresentação → Dados criptografados:",
        dadosCriptografados
    );


    //Salva dados criptografados
    localStorage.setaItem(
        "dadosCriptografados",
        JSON.stringify(dadosCriptografados)
    );

    // Vai para a nova pagina
    window.location.href = "resultado.html";

}


// =========================
// Próxima camada (simulada)
// =========================
function proximaCamadaOSI(dados) {

    console.log(
        "Próxima camada OSI recebeu:",
        dados
    );

}