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


const ferramentasGit = [
  {
    codigo: "TOOL_01",
    nome: "GitHub Desktop",
    plataforma: "Windows / macOS",
    preco: "Gratuito",
    descricao: "Interface oficial e intuitiva criada pelo GitHub, ideal para quem está começando a visualizar commits, diffs e pull requests sem depender apenas do terminal."
  },
  {
    codigo: "TOOL_02",
    nome: "GitKraken",
    plataforma: "Windows / macOS / Linux",
    preco: "Freemium",
    descricao: "Cliente visual completo com gráfico interativo de branches, editor de merge embutido e integração direta com GitHub, GitLab e Bitbucket."
  },
  {
    codigo: "TOOL_03",
    nome: "Sourcetree",
    plataforma: "Windows / macOS",
    preco: "Gratuito",
    descricao: "Cliente desktop desenvolvido pela Atlassian que oferece controle detalhado de repositórios locais e remotos em uma interface organizada."
  },
  {
    codigo: "TOOL_04",
    nome: "GitLens (VS Code)",
    plataforma: "Extensão Multiplataforma",
    preco: "Freemium",
    descricao: "Extensão para Visual Studio Code que exibe quem alterou cada linha de código (git blame), histórico de arquivos e comparação de branches direto no editor."
  }
];

const containerFerramentas = document.getElementById("lista-ferramentas");

if (containerFerramentas) {
  for (const ferramenta of ferramentasGit) {
    // 1. Cria o card principal usando sua classe .box
    const card = document.createElement("article");
    card.className = "box flex flex-col justify-between";

    // 2. Cria o cabeçalho superior (código + badge de preço)
    const topo = document.createElement("div");
    topo.className = "flex items-center justify-between gap-2";

    const spanCodigo = document.createElement("span");
    spanCodigo.className = "num";
    spanCodigo.textContent = ferramenta.codigo;

    const badgePreco = document.createElement("span");
    badgePreco.className = "font-mono text-[11px] px-2.5 py-0.5 rounded border border-line bg-dark text-ok";
    badgePreco.textContent = ferramenta.preco;

    topo.append(spanCodigo, badgePreco);

    // 3. Cria o título (<h3> estilizado automaticamente pelo .box h3)
    const titulo = document.createElement("h3");
    titulo.textContent = ferramenta.nome;

    // 4. Cria a descrição (<p> estilizado automaticamente pelo .box p)
    const descricao = document.createElement("p");
    descricao.textContent = ferramenta.descricao;

    // 5. Cria o rodapé do card com a plataforma suportada
    const rodape = document.createElement("div");
    rodape.className = "mt-5 pt-3 border-t border-line font-mono text-[12px] text-muted flex items-center gap-2";

    const icone = document.createElement("i");
    icone.className = "fa-solid fa-desktop text-brand";
    icone.setAttribute("aria-hidden", "true");

    const textoPlataforma = document.createElement("span");
    textoPlataforma.textContent = ferramenta.plataforma;

    rodape.append(icone, textoPlataforma);

    // 6. Insere tudo dentro do card e adiciona o card na página
    card.append(topo, titulo, descricao, rodape);
    containerFerramentas.append(card);
  }
}

