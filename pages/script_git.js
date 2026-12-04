// ================= TÓPICOS DO MENU (gerados com createElement) =================

const topics = [
  { id: "historia", label: "01 · História" },
  { id: "beneficios", label: "02 · Benefícios" },
  { id: "funcionamento", label: "03 · Funcionamento" },
  { id: "versionamento", label: "04 · Versionamento" },
  { id: "repositorio", label: "05 · Repositório local" },
  { id: "working-directory", label: "06 · Working Directory" },
  { id: "staging", label: "07 · Staging Area" },
  { id: "commits", label: "08 · Commits" },
  { id: "historico", label: "09 · Histórico" },
  { id: "branches", label: "10 · Branches" },
  { id: "conflitos", label: "11 · Conflitos" },
  { id: "remoto", label: "12 · Repositório remoto" },
  { id: "gitignore", label: "13 · .gitignore" },
  { id: "comparacao", label: "14 · Git × GitHub" },
  { id: "fluxo", label: "15 · Fluxo" },
  { id: "boas-praticas", label: "16 · Boas práticas" },
  { id: "configuracao", label: "17 · Configuração" },
  { id: "resumo", label: "18 · Resumo" },
];

const topicsList = document.getElementById("topics-list");

for (const topic of topics) {
  const li = document.createElement("li");
  const link = document.createElement("a");

  link.href = `#${topic.id}`;
  link.textContent = topic.label;

  li.append(link);
  topicsList.append(li);
}

// ================= ABRIR / FECHAR O MENU =================

const toggleBtn = document.getElementById("menu-toggle");
const topicsMenu = document.getElementById("topics-menu");

function setMenu(open) {
  topicsMenu.classList.toggle("open", open);
  toggleBtn.classList.toggle("active", open);
  toggleBtn.setAttribute("aria-expanded", String(open));
  toggleBtn.setAttribute(
    "aria-label",
    open ? "Fechar menu de tópicos" : "Abrir menu de tópicos"
  );
}

// abre/fecha ao clicar no botão (toggle)
toggleBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  setMenu(!topicsMenu.classList.contains("open"));
});

// fecha ao clicar em um tópico
topicsMenu.addEventListener("click", (e) => {
  if (e.target.closest("a")) setMenu(false);
});

// fecha ao clicar fora do menu
document.addEventListener("click", (e) => {
  if (!topicsMenu.contains(e.target)) setMenu(false);
});

// fecha com a tecla Esc
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});

// ================= MODO CLARO / ESCURO =================

const THEME_KEY = "theme";
const themeBtn = document.getElementById("theme-toggle");

function setTheme(theme) {
  // o CSS troca todas as cores a partir deste atributo
  document.documentElement.setAttribute("data-theme", theme);

  const isLight = theme === "light";
  themeBtn.textContent = isLight ? "Modo escuro" : "Modo claro";
  themeBtn.setAttribute(
    "aria-label",
    isLight ? "Ativar modo escuro" : "Ativar modo claro"
  );

  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (err) {
    // sem localStorage: o tema vale só até recarregar a página
  }
}

// tema salvo (se houver); o padrão é o escuro
let savedTheme = "dark";
try {
  savedTheme = localStorage.getItem(THEME_KEY) || "dark";
} catch (err) {}
setTheme(savedTheme);

themeBtn.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  setTheme(current === "light" ? "dark" : "light");
});