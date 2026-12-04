// pagina inicial
const botaoTema = document.querySelector("#botao-tema");

function aplicarTema(claro){
  document.body.classList.toggle("light", claro)
  botaoTema.querySelector("span").textContent=claro?"Tema escuro":"Tema claro"
  botaoTema.setAttribute("aria-pressed", claro)
}
aplicarTema(localStorage.getItem("tema") ==="claro")


botaoTema.addEventListener("click", () => {
  const claro = !document.body.classList.contains("light");
  aplicarTema(claro);
  localStorage.setItem("tema", claro ? "claro" : "escuro");
});

