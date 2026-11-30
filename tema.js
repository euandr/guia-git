// pagina inicial
const botaoTema = document.querySelector("#botao-tema");

botaoTema.addEventListener("click", () => {
  const temaClaro = document.body.classList.toggle("light");
  botaoTema.querySelector("span").textContent = temaClaro
    ? "Tema escuro"
    : "Tema claro";
  botaoTema.setAttribute("aria-pressed", temaClaro);
});

// pagina GUIAS
