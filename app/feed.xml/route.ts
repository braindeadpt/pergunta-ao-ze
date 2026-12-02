import { TEMAS } from "@/lib/data/temas";
import { SITE_URL } from "@/lib/site";

/* Feed RSS 2.0 das respostas curadas — agentes e leitores usam-no para
 * descobrir conteúdo novo. Só entram perguntas verificadas (têm data). */
export const dynamic = "force-static";

const xmlEscape = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

export function GET() {
  const itens = TEMAS.flatMap((tema) =>
    tema.perguntas
      .filter((p) => p.resposta.verificadoEm)
      .map((p) => ({
        tema: tema.titulo,
        id: p.id,
        texto: p.texto,
        descricao: p.resposta.passos[0] ?? p.texto,
        data: p.resposta.verificadoEm!,
      })),
  ).sort((a, b) => (a.data < b.data ? 1 : -1));

  const itemsXml = itens
    .map((i) => {
      const url = `${SITE_URL}/p/${i.id}`;
      return `    <item>
      <title>${xmlEscape(i.texto)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(`${i.data}T12:00:00Z`).toUTCString()}</pubDate>
      <category>${xmlEscape(i.tema)}</category>
      <description>${xmlEscape(i.descricao)}</description>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Pergunta ao Zé</title>
    <link>${SITE_URL}</link>
    <description>Respostas curadas sobre serviços públicos portugueses — passos verificados e fontes oficiais.</description>
    <language>pt-PT</language>
${itemsXml}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
