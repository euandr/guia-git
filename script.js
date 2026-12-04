if (typeof lucide !== "undefined") {
  lucide.createIcons();
}

// ----------- camada de outras guias -------
function irParaGithub() {
  window.open("https://github.com", "_blank");
}
function irParaGit() {
  window.location.href = "./pages/git.html";
}

function irParaGuias() {
  window.location.href = "./pages/guias.html";
}

// --------------------------------------- github.com alana ----------------------------------------------------

function criarElemento(tag, classe, texto) {
    const elemento = document.createElement(tag);
    if (classe) elemento.className = classe;
    if (texto !== undefined) elemento.textContent = texto;
    return elemento;
}

// 1. RESUMO DAS FUNCIONALIDADES
const resumoFuncionalidades = [
    {
        numero: "01",
        titulo: "Hospede",
        descricao: "Seus repositórios ficam disponíveis na nuvem."
    },
    {
        numero: "02",
        titulo: "Colabore",
        descricao: "Trabalhe com outras pessoas usando branches e PRs."
    },
    {
        numero: "03",
        titulo: "Organize",
        descricao: "Use Issues e Projects para acompanhar tarefas."
    }
];
const areaResumo = document.querySelector("#resumo-funcionalidades");

for (const item of areaResumo ? resumoFuncionalidades : []) {
    const card = criarElemento("article", "min-w-0 p-[24px] md:p-[28px]");

    card.append(
        criarElemento("span", "numero", item.numero),
        criarElemento("strong", "", item.titulo),
        criarElemento("p", "", item.descricao)
    );
    areaResumo.append(card);
}


// 2. PRIMEIROS PASSOS
const primeirosPassos = [
    {
        numero: "01",
        icone: "fa-brands fa-github",
        titulo: "Criando sua conta",
        descricao: "Acesse o GitHub e explore a interface principal.",
        tipoLista: "ol",
        itens: [
            "Acesse github.com e crie uma conta.",
            "Conheça o Dashboard, onde aparecem seus projetos e atualizações.",
            "Explore Repositories, onde ficam os arquivos e o histórico de commits."
        ]
    },
    {
        numero: "02",
        icone: "fa-solid fa-shield-halved",
        titulo: "Autenticação segura",
        descricao: "O GitHub utiliza métodos de autenticação para proteger o acesso aos repositórios.",
        tipoLista: "ul",
        itens: [
            "Token de Acesso Pessoal (PAT): token utilizado para autenticação em operações compatíveis.",
            "Chave SSH: par de chaves criptográficas que permite autenticação pelo terminal."
        ]
    },
    {
        numero: "03",
        icone: "fa-solid fa-users",
        titulo: "Gerenciamento de colaboradores",
        descricao: "Adicione integrantes ao repositório para que a equipe possa trabalhar em conjunto.",
        tipoLista: "ol",
        itens: [
            "Abra o repositório no GitHub.",
            "Entre em Settings → Collaborators.",
            "Clique em Add people.",
            "Envie o convite para os colegas."
        ]
    }
];
const listaPrimeirosPassos = document.querySelector("#lista-primeiros-passos");

for (const passo of listaPrimeirosPassos ? primeirosPassos : []) {
    const artigo = criarElemento("article", "card-github min-w-0 p-[24px] md:p-[28px]");

    const icone = criarElemento("i", `${passo.icone} icone-card`);
    icone.setAttribute("aria-hidden", "true");

    const lista = criarElemento(passo.tipoLista);

    for (let indiceItem = 0; indiceItem < passo.itens.length; indiceItem++) {
        const textoItem = passo.itens[indiceItem];
        const itemLista = criarElemento("li");

        // Link original para o site oficial do GitHub.
        if (passo.numero === "01" && indiceItem === 0) {
            itemLista.append(document.createTextNode("Acesse "));

            const linkGitHub = criarElemento("a", "", "github.com");
            linkGitHub.href = "https://github.com/";
            linkGitHub.target = "_blank";
            linkGitHub.rel = "noopener noreferrer";

            itemLista.append(
                linkGitHub,
                document.createTextNode(" e crie uma conta.")
            );

        } else if (textoItem.includes(":")) {
            const partes = textoItem.split(":");

            itemLista.append(
                criarElemento("strong", "", `${partes.shift()}:`)
            );
            itemLista.append(
                document.createTextNode(` ${partes.join(":").trim()}`)
            );

        } else {
            itemLista.textContent = textoItem;
        }

        lista.append(itemLista);
    }

    artigo.append(
        criarElemento("span", "numero-card", passo.numero),
        icone,
        criarElemento("h3", "", passo.titulo),
        criarElemento("p", "", passo.descricao),
        lista
    );
    listaPrimeirosPassos.append(artigo);
}


// 3. SINCRONIZAÇÃO DE CÓDIGO
const comandosGit = [
    {
        numero: "01",
        titulo: "Clonando um repositório",
        descricao: "Se o projeto já existe no GitHub, faça uma cópia completa para o computador.",
        codigo: "git clone https://github.com/usuario/nome-do-projeto.git"
    },
    {
        numero: "02",
        titulo: "Vinculando ao GitHub",
        descricao: "Conecte uma pasta local a um repositório remoto existente.",
        codigo: "git remote add origin https://github.com/usuario/nome-do-projeto.git"
    },
    {
        numero: "03",
        titulo: "Enviando alterações",
        descricao: "Depois do commit, envie as alterações locais para o GitHub.",
        codigo: "git push origin main"
    },
    {
        numero: "04",
        titulo: "Atualizando o projeto",
        descricao: "Baixe as alterações mais recentes antes de começar a trabalhar.",
        codigo: "git pull origin main"
    }
];
const listaComandos = document.querySelector("#lista-comandos");

for (const comando of listaComandos ? comandosGit : []) {
    const artigo = criarElemento("article", "comando min-w-0 p-[24px]");

    const codigo = criarElemento(
        "code",
        "block max-w-full whitespace-normal break-words",
        comando.codigo
    );
    artigo.append(
        criarElemento("span", "", comando.numero),
        criarElemento("h3", "", comando.titulo),
        criarElemento("p", "", comando.descricao),
        codigo
    );
    listaComandos.append(artigo);
}


// 4. FLUXO DE TRABALHO EM EQUIPE -- GITHUB FLOW
const etapasGitHub = [
    {
        numero: "01",
        icone: "fa-solid fa-code-branch",
        titulo: "Branch",
        descricao: "Crie uma branch para cada tarefa, em vez de alterar diretamente a main.",
        codigo: "git checkout -b feature-login"
    },
    {
        numero: "02",
        icone: "fa-solid fa-code-pull-request",
        titulo: "Pull Request",
        descricao: "Envie sua branch para o GitHub e abra um PR para propor a integração."
    },
    {
        numero: "03",
        icone: "fa-solid fa-magnifying-glass",
        titulo: "Code Review",
        descricao: "A equipe pode comentar, solicitar ajustes e aprovar as alterações."
    },
    {
        numero: "04",
        icone: "fa-solid fa-code-merge",
        titulo: "Merge",
        descricao: "Depois da revisão, a alteração pode ser integrada à versão principal."
    }
];
const areaEtapas = document.querySelector("#etapas-github-flow");

let indiceEtapa = 0;

for (const etapa of areaEtapas ? etapasGitHub : []) {
    const artigo = criarElemento("article", "etapa min-w-0 p-[24px] xl:flex-1");

    const icone = criarElemento("i", etapa.icone);
    icone.setAttribute("aria-hidden", "true");

    artigo.append(
        criarElemento("span", "", etapa.numero),
        icone,
        criarElemento("h3", "", etapa.titulo),
        criarElemento("p", "", etapa.descricao)
    );

    if (etapa.codigo) {
        artigo.append(criarElemento("code", "", etapa.codigo));
    }
    areaEtapas.append(artigo);

    if (indiceEtapa < etapasGitHub.length - 1) {
        const seta = criarElemento(
            "div",
            "seta hidden self-center xl:block",
            "→"
        );
        seta.setAttribute("aria-hidden", "true");
        areaEtapas.append(seta);
    }
    indiceEtapa++;
}


// 5. GERENCIAMENTO DE PROJETOS -- ISSUES E PROJECTS
const colunasKanban = [
    {
        titulo: "To Do",
        descricao: "Tarefas pendentes"
    },
    {
        titulo: "In Progress",
        descricao: "Em andamento"
    },
    {
        titulo: "Done",
        descricao: "Concluído"
    }
];

const recursosProjeto = [
    {
        numero: "01",
        icone: "fa-regular fa-circle-check",
        titulo: "GitHub Issues",
        descricao: "Transforme tarefas e problemas em itens acompanháveis dentro do repositório.",
        itens: [
            "Crie uma Issue para cada tarefa.",
            "Atribua responsáveis.",
            "Use labels como bug, documentation e enhancement."
        ]
    },
    {
        numero: "02",
        icone: "fa-solid fa-table-columns",
        titulo: "GitHub Projects",
        descricao: "Visualize o andamento do projeto usando um quadro no estilo Kanban.",
        kanban: true
    }
];

const areaProjetos = document.querySelector("#cards-projetos");

for (const recurso of areaProjetos ? recursosProjeto : []) {
    const artigo = criarElemento("article", "card-github min-w-0 p-[24px] md:p-[28px]");

    const icone = criarElemento("i", `${recurso.icone} icone-card`);
    icone.setAttribute("aria-hidden", "true");

    artigo.append(
        criarElemento("span", "numero-card", recurso.numero),
        icone,
        criarElemento("h3", "", recurso.titulo),
        criarElemento("p", "", recurso.descricao)
    );

    // Lista de funcionalidades -- GitHub Issues.
    if (recurso.itens) {
        const lista = criarElemento("ul");

        for (const texto of recurso.itens) {
            lista.append(criarElemento("li", "", texto));
        }
        artigo.append(lista);
    }

    // C]olunas do quadro Kanban -- GitHub Projects.
    if (recurso.kanban) {
        const quadro = criarElemento(
            "div",
            "kanban mt-[24px] grid grid-cols-1 gap-[10px] md:grid-cols-3"
        );
        for (const coluna of colunasKanban) {
            const item = criarElemento(
                "div",
                "min-w-0 min-h-[90px] p-[12px]"
            );
            item.append(
                criarElemento("b", "", coluna.titulo),
                criarElemento("span", "", coluna.descricao)
            );
            quadro.append(item);
        }
        artigo.append(quadro);
    }
    areaProjetos.append(artigo);
}

// --------------------- git.html pagina davi ----------------------

const ferramentasGit = [
  {
    codigo: "TOOL_01",
    nome: "GitHub Desktop",
    plataforma: "Windows / macOS",
    preco: "Gratuito",
    descricao:
      "Interface oficial e intuitiva criada pelo GitHub, ideal para quem está começando a visualizar commits, diffs e pull requests sem depender apenas do terminal.",
  },
  {
    codigo: "TOOL_02",
    nome: "GitKraken",
    plataforma: "Windows / macOS / Linux",
    preco: "Freemium",
    descricao:
      "Cliente visual completo com gráfico interativo de branches, editor de merge embutido e integração direta com GitHub, GitLab e Bitbucket.",
  },
  {
    codigo: "TOOL_03",
    nome: "Sourcetree",
    plataforma: "Windows / macOS",
    preco: "Gratuito",
    descricao:
      "Cliente desktop desenvolvido pela Atlassian que oferece controle detalhado de repositórios locais e remotos em uma interface organizada.",
  },
  {
    codigo: "TOOL_04",
    nome: "GitLens (VS Code)",
    plataforma: "Extensão Multiplataforma",
    preco: "Freemium",
    descricao:
      "Extensão para Visual Studio Code que exibe quem alterou cada linha de código (git blame), histórico de arquivos e comparação de branches direto no editor.",
  },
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
    badgePreco.className =
      "font-mono text-[11px] px-2.5 py-0.5 rounded border border-line bg-dark text-ok";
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
    rodape.className =
      "mt-5 pt-3 border-t border-line font-mono text-[12px] text-muted flex items-center gap-2";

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

// ---------------------pagina Inicial---------------------

function codeHTML(lines) {
  return lines
    .map(([cls, text]) =>
      cls === "path-terminal"
        ? `<p><span class="path-terminal">${text}</span></p>`
        : `<p class="${cls}">${text}</p>`,
    )
    .join("");
}

const commands = {
  status: {
    title: "git status",
    description:
      "Exibe o estado atual do diretório de trabalho e mostra quais arquivos foram modificados, preparados ou ainda não rastreados.",
    code: [
      ["path-terminal", "$ git status"],
      ["color-gray", "On branch main"],
      ["color-red", "modified: src/app.js"],
      ["color-red", "modified: style.css"],
      ["color-green-light", "nothing committed yet"],
    ],
  },
  add: {
    title: "git add .",
    description:
      "Move as alterações escolhidas para a staging area, preparando exatamente o que será incluído no próximo commit.",
    code: [
      ["path-terminal", "$ git add ."],
      ["color-gray", "Changes to be committed:"],
      ["color-green-light", "new file: index.html"],
      ["color-green-light", "modified: app.js"],
    ],
  },
  commit: {
    title: 'git commit -m "mensagem"',
    description:
      "Cria um snapshot permanente das alterações que estão na staging area e adiciona esse ponto ao histórico do projeto.",
    code: [
      ["path-terminal", '$ git commit -m "feat: dashboard"'],
      ["color-green-light", "[main a81c2e9]"],
      ["color-gray", "2 files changed"],
      ["color-green-light", "create mode 100644 index.html"],
    ],
  },
  branch: {
    title: "git branch",
    description:
      "Lista, cria ou remove branches. Branches permitem desenvolver funcionalidades isoladamente sem alterar diretamente a linha principal.",
    code: [
      ["path-terminal", "$ git branch"],
      ["color-green-light", "* main"],
      ["color-purple", "  feature/auth"],
      ["color-purple", "  feature/ui"],
    ],
  },
  push: {
    title: "git push origin main",
    description:
      "Envia seus commits locais para o repositório remoto, como um repositório hospedado no GitHub.",
    code: [
      ["path-terminal", "$ git push origin main"],
      ["color-gray", "Enumerating objects: 8"],
      ["color-gray", "Writing objects: 100%"],
      ["color-green-light", "Everything up-to-date."],
    ],
  },
  pull: {
    title: "git pull",
    description:
      "Busca as alterações mais recentes do repositório remoto e integra essas mudanças ao seu branch local.",
    code: [
      ["path-terminal", "$ git pull"],
      ["color-gray", "Updating a81c2e9..f92ab31"],
      ["color-gray", "Fast-forward"],
      ["color-green-light", "3 files changed"],
    ],
  },
};

const buttons = document.querySelectorAll(".command-button");
const title = document.getElementById("commandTitle");
const description = document.getElementById("commandDescription");
const code = document.getElementById("commandCode");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const data = commands[button.dataset.command];
    if (!data) return;

    document.querySelector(".command-button.active").classList.remove("active");
    button.classList.add("active");

    title.textContent = data.title;
    description.textContent = data.description;
    code.innerHTML = codeHTML(data.code);
  });
});

// --------------------------------pagina sobre-------------------------------

function copiarPix() {
  const chave = document.getElementById("chavePix").textContent;

  navigator.clipboard.writeText(chave);
}

function darEstrela() {
  window.open("https://github.com/euandr/guia-git", "_blank");
}

// estava desenvolvendo no brave e nele nao dava para usar essa opcao
function compartilharProjeto() {
  if (navigator.share) {
    navigator.share({
      title: "GitBase",
      text: "Confira o GitBase, um projeto para aprender Git e GitHub!",
      url: window.location.href,
    });
  } else {
    alert("Seu navegador não suporta compartilhamento.");
  }
}

// ----------------------------------pagina guias-----------------------------

const guideToggles = document.querySelectorAll(".botao-guia");

function closeGuide(toggle, content) {
  toggle.setAttribute("aria-expanded", "false");
  toggle.querySelector(".indicador-guia").textContent = "+";
  content.style.height = `${content.scrollHeight}px`;
  requestAnimationFrame(() => {
    content.style.height = "0px";
  });
  content.addEventListener(
    "transitionend",
    () => {
      content.hidden = true;
    },
    { once: true },
  );
}

function openGuide(toggle, content) {
  content.hidden = false;
  content.style.height = "0px";
  toggle.setAttribute("aria-expanded", "true");
  toggle.querySelector(".indicador-guia").textContent = "−";
  requestAnimationFrame(() => {
    content.style.height = `${content.scrollHeight}px`;
  });
  content.addEventListener(
    "transitionend",
    () => {
      content.style.height = "auto";
    },
    { once: true },
  );
}

guideToggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const content = document.getElementById(
      toggle.getAttribute("aria-controls"),
    );
    const isOpen = toggle.getAttribute("aria-expanded") === "true";

    guideToggles.forEach((otherToggle) => {
      if (
        otherToggle === toggle ||
        otherToggle.getAttribute("aria-expanded") !== "true"
      )
        return;
      closeGuide(
        otherToggle,
        document.getElementById(otherToggle.getAttribute("aria-controls")),
      );
    });

    if (isOpen) {
      closeGuide(toggle, content);
    } else {
      openGuide(toggle, content);
    }
  });
});

const gitReferenceData = {
  init: {
    title: "git init",
    description:
      "Cria um novo repositório Git na pasta atual, preparando-a para registrar versões do projeto.",
    usage: "git init",
    terminal:
      "$ git init\n\nInitialized empty Git repository in /projetos/meu-projeto/.git/",
  },
  status: {
    title: "git status",
    description:
      "Mostra o estado atual do repositório, incluindo arquivos modificados, preparados e não rastreados.",
    usage: "git status",
    terminal:
      "$ git status\n\nOn branch main\nnothing to commit, working tree clean",
  },
  config: {
    title: "git config",
    description:
      "Define opções do Git, como o nome e o e-mail usados nos commits.",
    usage: 'git config --global user.name "Seu nome"',
    terminal: '$ git config --global user.name "Ana Silva"\n\n',
  },
  add: {
    title: "git add",
    description:
      "Adiciona arquivos à staging area, selecionando as alterações que entrarão no próximo commit.",
    usage: "git add arquivo.txt",
    terminal: "$ git add arquivo.txt\n\n$",
  },
  commit: {
    title: "git commit",
    description:
      "Registra no histórico as alterações que foram colocadas na staging area.",
    usage: 'git commit -m "mensagem"',
    terminal:
      '$ git commit -m "Adiciona página inicial"\n\n[main 4f2a91c] Adiciona página inicial\n 1 file changed, 12 insertions(+)',
  },
  restore: {
    title: "git restore",
    description:
      "Descarta alterações locais de um arquivo e recupera a versão registrada no último commit.",
    usage: "git restore arquivo.txt",
    terminal: "$ git restore style.css\n\n$",
  },
  "restore-staged": {
    title: "git restore --staged",
    description:
      "Remove um arquivo da staging area, mantendo suas alterações no diretório de trabalho.",
    usage: "git restore --staged arquivo.txt",
    terminal: "$ git restore --staged index.html\n\n$",
  },
  log: {
    title: "git log",
    description:
      "Exibe os commits do histórico do repositório, do mais recente ao mais antigo.",
    usage: "git log --oneline",
    terminal:
      "$ git log --oneline -3\n\n4f2a91c Adiciona página inicial\n81c0de2 Ajusta estilos\n2be7a10 Commit inicial",
  },
  diff: {
    title: "git diff",
    description:
      "Compara alterações ainda não preparadas com a versão registrada no último commit.",
    usage: "git diff",
    terminal: "$ git diff\n\n- versão antiga\n+ versão atual",
  },
  revert: {
    title: "git revert",
    description:
      "Desfaz as alterações de um commit criando um novo commit, preservando o histórico.",
    usage: "git revert ID_DO_COMMIT",
    terminal:
      '$ git revert 4f2a91c\n\n[main 7d1b2aa] Revert "Adiciona página inicial"\n 1 file changed, 12 deletions(-)',
  },
  reset: {
    title: "git reset",
    description:
      "Move a referência da branch para outro commit e pode remover alterações do histórico local.",
    usage: "git reset --soft ID_DO_COMMIT",
    terminal:
      "$ git reset --hard HEAD~1\n\nHEAD is now at 81c0de2 Ajusta estilos",
  },
  branch: {
    title: "git branch",
    description:
      "Lista, cria ou remove branches que representam linhas de desenvolvimento.",
    usage: "git branch nome-da-branch",
    terminal: "$ git branch\n\n* main\n  feature/login",
  },
  switch: {
    title: "git switch",
    description:
      "Troca para outra branch ou cria uma nova branch para continuar o trabalho.",
    usage: "git switch -c nome-da-branch",
    terminal:
      "$ git switch -c feature/login\n\nSwitched to a new branch 'feature/login'",
  },
  merge: {
    title: "git merge",
    description: "Integra em uma branch as alterações feitas em outra branch.",
    usage: "git merge nome-da-branch",
    terminal:
      "$ git merge feature/login\n\nUpdating 81c0de2..4f2a91c\nFast-forward\n login.html | 12 ++++++++++++\n 1 file changed, 12 insertions(+)",
  },
  remote: {
    title: "git remote",
    description:
      "Gerencia as conexões do repositório local com repositórios remotos.",
    usage: "git remote -v",
    terminal:
      "$ git remote -v\n\norigin  https://github.com/usuario/projeto.git (fetch)\norigin  https://github.com/usuario/projeto.git (push)",
  },
  clone: {
    title: "git clone",
    description:
      "Copia um repositório remoto para o computador e configura sua conexão com a origem.",
    usage: "git clone URL_DO_REPOSITORIO",
    terminal:
      "$ git clone https://github.com/usuario/projeto.git\n\nCloning into 'projeto'...\nremote: Enumerating objects: 24, done.\nReceiving objects: 100% (24/24), done.",
  },
  pull: {
    title: "git pull",
    description:
      "Busca alterações do repositório remoto e tenta integrá-las à branch local atual.",
    usage: "git pull origin main",
    terminal:
      "$ git pull\n\nUpdating 81c0de2..4f2a91c\nFast-forward\n 2 files changed, 8 insertions(+)",
  },
  push: {
    title: "git push",
    description:
      "Envia commits da branch local para um repositório remoto, como o GitHub.",
    usage: "git push origin main",
    terminal:
      "$ git push origin main\n\nEnumerating objects: 5, done.\nWriting objects: 100% (3/3), done.\nTo https://github.com/usuario/projeto.git\n   81c0de2..4f2a91c  main -> main",
  },
  stash: {
    title: "git stash",
    description:
      "Guarda temporariamente alterações não commitadas para deixar o diretório de trabalho limpo.",
    usage: 'git stash push -m "mensagem"',
    terminal:
      "$ git stash\n\nSaved working directory and index state WIP on feature/login: 4f2a91c Adiciona página inicial",
  },
  tag: {
    title: "git tag",
    description:
      "Cria ou lista marcadores no histórico, geralmente usados para identificar versões.",
    usage: 'git tag -a v1.0.0 -m "Versão 1.0.0"',
    terminal: "$ git tag v1.0.0\n\n",
  },
};

const referenceButtons = document.querySelectorAll(".comando-referencia");
const referenceTitle = document.getElementById("referenciaTitulo");
const referenceDescription = document.getElementById("referenciaDescricao");
const referenceUsage = document.getElementById("referenciaUso");
const referenceTerminal = document.getElementById("referenciaTerminal");

function showGitReference(command) {
  const data = gitReferenceData[command];
  if (!data || !referenceTitle) return;

  referenceButtons.forEach((button) =>
    button.classList.toggle("ativo", button.dataset.command === command),
  );
  referenceTitle.textContent = data.title;
  referenceDescription.textContent = data.description;
  referenceUsage.textContent = data.usage;
  referenceTerminal.textContent = data.terminal;
}

referenceButtons.forEach((button) => {
  button.addEventListener("click", () =>
    showGitReference(button.dataset.command),
  );
});

showGitReference("init");
