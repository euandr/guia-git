// ======================================================
// FORMULÁRIO DE DÚVIDAS
// ======================================================

document.querySelectorAll("[data-formulario-duvidas]").forEach((formulario) => {
    const secao = formulario.closest(".secao-formulario-duvidas");
    const botaoAbrir = secao?.querySelector("[data-formulario-toggle]");
    const painel = secao?.querySelector(".painel-formulario-duvidas");

    const campoNome = formulario.querySelector("#nome-contato");
    const campoEmail = formulario.querySelector("#email-contato");
    const campoMensagem = formulario.querySelector("#mensagem-contato");

    const erroNome = formulario.querySelector("#erro-nome");
    const erroEmail = formulario.querySelector("#erro-email");
    const erroMensagem = formulario.querySelector("#erro-mensagem");
    const contadorMensagem = formulario.querySelector("#contador-mensagem");
    const retorno = formulario.querySelector("[data-retorno-formulario]");

    // Abre e recolhe o formulário pelo botão.
    if (botaoAbrir && painel) {
        botaoAbrir.addEventListener("click", () => {
            const aberto = botaoAbrir.getAttribute("aria-expanded") === "true";
            botaoAbrir.setAttribute("aria-expanded", String(!aberto));
            painel.hidden = aberto;
        });
    }

    // Atualiza o contador enquanto a pessoa digita.
    if (campoMensagem && contadorMensagem) {
        campoMensagem.addEventListener("input", () => {
            contadorMensagem.textContent =
                `${campoMensagem.value.length}/500 caracteres`;
        });
    }

    // Limpa a mensagem geral quando a pessoa começa a corrigir os campos.
    formulario.addEventListener("input", () => {
        retorno.textContent = "";
        retorno.classList.remove("erro", "sucesso");
    });

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();

        // Limpa erros anteriores.
        erroNome.textContent = "";
        erroEmail.textContent = "";
        erroMensagem.textContent = "";
        retorno.textContent = "";
        retorno.classList.remove("erro", "sucesso");

        const nome = campoNome.value.trim();
        const email = campoEmail.value.trim();
        const mensagem = campoMensagem.value.trim();

        const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        let formularioValido = true;

        // Validação do nome.
        if (nome.length < 2) {
            erroNome.textContent =
                "Informe seu nome (mínimo de 2 caracteres).";
            formularioValido = false;
        }

        // Validação do e-mail.
        if (!emailValido) {
            erroEmail.textContent =
                "Informe um endereço de e-mail válido.";
            formularioValido = false;
        }

        // Validação da mensagem.
        if (mensagem.length < 10) {
            erroMensagem.textContent =
                "Escreva uma dúvida com pelo menos 10 caracteres.";
            formularioValido = false;
        }

        // Exibe os erros, caso existam.
        if (!formularioValido) {
            retorno.textContent =
                "Verifique os campos destacados e tente novamente.";
            retorno.classList.add("erro");
            return;
        }

        // Exibe a confirmação.
        retorno.textContent =
            `Obrigado, ${nome}! Sua dúvida foi validada.`;

        retorno.classList.add("sucesso");

        formulario.reset();
        contadorMensagem.textContent = "0/500 caracteres";
    });
});