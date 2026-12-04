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

for (const item of resumoFuncionalidades) {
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

for (const passo of primeirosPassos) {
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

for (const comando of comandosGit) {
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

for (const etapa of etapasGitHub) {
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

for (const recurso of recursosProjeto) {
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