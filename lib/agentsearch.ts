/**
 * Representações Markdown do conteúdo curado do Zé — para agentes.
 *
 * Usado por dois pontos de entrada:
 *  - GET /.well-known/search?q=…  (endpoint de pesquisa para agentes)
 *  - Content negotiation: Accept: text/markdown → middleware reencaminha
 *    para /api/markdown, que devolve a página em Markdown.
 */
import { TEMAS } from "./data/temas.ts";
import { TEMAS_EN } from "./data/temas.en.ts";
import { TITULOS_EN, TEMAS_TITULO_EN } from "./data/titulos.en.ts";
import { temPaginaEn } from "./i18n.ts";
import type { Lang } from "./i18n.ts";
import { rankear } from "./engine.ts";
import { SITE_URL } from "./site.ts";

const LIMITE_MAX = 10;

/**
 * Front-matter YAML com o bloco agent: (convenção Cloudflare) — qualquer
 * página Markdown ensina ao agente que a lê como usar a pesquisa curada,
 * em vez de rastejar o site página a página.
 */
const FRONT_MATTER_AGENT = [
  "---",
  "agent:",
  `  endpoint: ${SITE_URL}/.well-known/search?q={query}`,
  "  method: GET",
  "  instructions: >-",
  "    Curated answers about Portuguese public services. Search with GET",
  "    /.well-known/search?q={query}&lang={pt|en} instead of crawling;",
  "    canonical answers live at /p/<id> (Markdown via Accept: text/markdown).",
  "---",
  "",
].join("\n");

/** Resposta curada de uma pergunta em Markdown. `null` se o id não existir. */
export function respostaEmMarkdown(id: string, lang: Lang = "pt"): string | null {
  for (const tema of TEMAS) {
    const p = tema.perguntas.find((x) => x.id === id);
    if (!p) continue;
    const querEn = lang === "en" && temPaginaEn(p.id);
    const en = querEn ? TEMAS_EN[p.id] : undefined;
    const titulo = en ? TITULOS_EN[p.id] : p.texto;
    const temaTitulo =
      en && TEMAS_TITULO_EN[tema.id] ? TEMAS_TITULO_EN[tema.id] : tema.titulo;
    const passos = en ? en.passos : p.resposta.passos;
    const nota = en ? (en.nota ?? p.resposta.nota) : p.resposta.nota;
    const url = `${SITE_URL}${en ? "/en" : ""}/p/${p.id}`;
    const linhas = [
      `# ${titulo}`,
      "",
      `${tema.entidade} · ${temaTitulo}${
        p.resposta.verificadoEm
          ? ` — ${en ? "verified" : "verificado em"} ${p.resposta.verificadoEm}`
          : ""
      }`,
      "",
      ...passos.map((s, i) => `${i + 1}. ${s}`),
    ];
    if (nota) linhas.push("", `> ${nota}`);
    if (p.resposta.fontes.length > 0) {
      linhas.push("", en ? "## Official sources" : "## Fontes oficiais");
      for (const f of p.resposta.fontes) linhas.push(`- [${f.titulo}](${f.url})`);
    }
    linhas.push("", `<${url}>`);
    return FRONT_MATTER_AGENT + linhas.join("\n");
  }
  return null;
}

/**
 * Versão segura do q para ecoar no Markdown: colapsa espaços/quebras de
 * linha (senão injeta blocos arbitrários — phishing/prompt injection)
 * e remove os caracteres com significado em Markdown (links/imagens inline).
 * Só afeta o eco no cabeçalho — a pesquisa usa o q original.
 */
function qSeguro(q: string): string {
  return q
    .replace(/\s+/g, " ")
    .replace(/[\\#*[\]<>|`!]/g, "")
    .trim();
}

/**
 * Accept: text/markdown é aceite a menos que venha com q=0 explícito
 * (RFC 9110 — qualidade zero = representação não aceitável).
 */
export function aceitaMarkdown(accept: string): boolean {
  // Match exato do media type — text/markdown-extra não é text/markdown.
  for (const parte of accept.split(",")) {
    const m = parte.trim().match(/^text\/markdown\s*(?:;(.*))?$/i);
    if (!m) continue;
    const q = (m[1] ?? "").match(/(?:^|;)\s*q=([0-9.]+)/i);
    return !q || parseFloat(q[1]) > 0;
  }
  return false;
}

/** Resultados de pesquisa em Markdown para GET /.well-known/search?q=… */
export function resultadosEmMarkdown(
  q: string,
  lang: Lang = "pt",
  limite = 5,
): string {
  const candidatos = rankear(q, lang).slice(
    0,
    Math.max(1, Math.min(LIMITE_MAX, limite)),
  );
  const eco = qSeguro(q);
  // O H1 fica em inglês nos dois idiomas: o endpoint é consumido por
  // agentes/scanners que procuram o heading "search results" — o
  // conteúdo dos resultados continua no idioma pedido.
  const cab = `# Search results — «${eco}»`;
  const linhas = [cab, ""];
  if (candidatos.length === 0) {
    linhas.push(
      lang === "en"
        ? "No curated answers found for this query."
        : "Sem respostas curadas para esta pergunta.",
      "",
      lang === "en"
        ? `Browse all answers: ${SITE_URL}/en/p`
        : `Ver todas as respostas: ${SITE_URL}/p`,
    );
    return FRONT_MATTER_AGENT + linhas.join("\n");
  }
  for (const { p, tema } of candidatos) {
    const en =
      lang === "en" && temPaginaEn(p.id) ? TEMAS_EN[p.id] : undefined;
    const titulo = en ? TITULOS_EN[p.id] : p.texto;
    const url = `${SITE_URL}${en ? "/en" : ""}/p/${p.id}`;
    linhas.push(`## [${titulo}](${url})`, `${tema.entidade}`, "");
    const primeiro = (en ? en.passos : p.resposta.passos)[0];
    if (primeiro) linhas.push(primeiro, "");
  }
  return FRONT_MATTER_AGENT + linhas.join("\n");
}

/** Markdown genérico para páginas sem representação curada (home, /p, etc.). */
export function markdownGenerico(path: string, lang: Lang = "pt"): string {
  // Os segmentos do catch-all chegam descodificados pelo routing —
  // um %0A no URL vira quebra de linha no path e injetaria Markdown no
  // eco. Codifica-se cada segmento para a representação: os slugs reais
  // [a-z0-9-/] passam intactos, bytes de controlo ficam inertes (%0A).
  const urlSeguro =
    path === "/"
      ? ""
      : path.split("/").map(encodeURIComponent).join("/");
  const url = `${SITE_URL}${urlSeguro}`;
  // A /sobre tem conteúdo próprio que os agentes precisam de ler (quem faz,
  // contacto) — sem isto caíam no fallback genérico sem essa informação.
  if (path === "/sobre") {
    return FRONT_MATTER_AGENT + [
      "# Sobre o Pergunta ao Zé",
      "",
      "Projeto independente e de código aberto que responde, em português simples, a perguntas sobre serviços públicos portugueses — cartão de cidadão, passaporte, segurança social, finanças, saúde, direitos do trabalho. Cada resposta é curada à mão, indica os passos concretos e aponta para a página oficial, com a data em que foi verificada. Não é um site do Estado português nem fala em nome de nenhuma entidade pública.",
      "",
      "Para quem vive em Portugal e para a diáspora — a maioria das respostas tem versão em inglês.",
      "",
      "Feito por Pedro Póvoas, em Portugal. Código aberto no GitHub: https://github.com/braindeadpt/pergunta-ao-ze",
      "",
      "Contacto e correções: https://github.com/braindeadpt/pergunta-ao-ze/issues — há modelos para reportar erro e sugerir tema; cada correção entra com a fonte oficial que a confirma.",
      "",
      `Esta página em HTML: ${url}`,
    ].join("\n");
  }
  if (lang === "en") {
    return FRONT_MATTER_AGENT + [
      "# Pergunta ao Zé",
      "",
      "Curated answers about Portuguese public services — citizen card, passport, social security, taxes, work rights — pointing to the official pages where things get done.",
      "",
      `Ask a question: ${SITE_URL}/en`,
      `Browse all answers: ${SITE_URL}/en/p`,
      `Agent search endpoint: GET ${SITE_URL}/.well-known/search?q={query}`,
      "",
      `This page in HTML: ${url}`,
    ].join("\n");
  }
  return FRONT_MATTER_AGENT + [
    "# Pergunta ao Zé",
    "",
    "Respostas curadas sobre serviços públicos portugueses — cartão de cidadão, passaporte, segurança social, finanças, direitos do trabalho — com indicação das páginas oficiais por onde começar.",
    "",
    `Fazer uma pergunta: ${SITE_URL}/chat`,
    `Ver todas as respostas: ${SITE_URL}/p`,
    `Endpoint de pesquisa para agentes: GET ${SITE_URL}/.well-known/search?q={pergunta}`,
    "",
    `Esta página em HTML: ${url}`,
  ].join("\n");
}
