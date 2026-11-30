/**
 * Content negotiation para agentes: o middleware reencaminha pedidos com
 * Accept: text/markdown para /api/markdown<pathname original> — o path
 * viaja na própria URL, por isso cada variante é cache-correta por
 * construção (sem seleção por header). Acesso direto também é válido:
 * GET /api/markdown/p/cc-renovar devolve a resposta curada em Markdown.
 * /p/<id> e /en/p/<id> devolvem a resposta curada; as restantes páginas
 * devolvem uma descrição genérica do site.
 */
import { NextResponse } from "next/server";
import { markdownGenerico, respostaEmMarkdown } from "@/lib/agentsearch";

export const dynamic = "force-dynamic";

export async function GET(
  _req: Request,
  ctx: { params: Promise<{ path?: string[] }> },
) {
  const segs = (await ctx.params).path ?? [];
  const raw = segs.length ? "/" + segs.join("/") : "/";
  // Truncagem por code points — .slice() por unidades UTF-16 podia
  // cortar um surrogate pair a meio (emoji no limite) e o
  // encodeURIComponent no formatador lançava URIError.
  const semBarraFinal = raw.replace(/\/+$/, "") || "/";
  const path = [...semBarraFinal].slice(0, 200).join("");
  const lang = path === "/en" || path.startsWith("/en/") ? "en" : "pt";
  const m = path.match(/^\/(?:en\/)?p\/([a-z0-9-]+)$/);
  const md =
    (m ? respostaEmMarkdown(m[1], lang) : null) ??
    markdownGenerico(path, lang);
  return new NextResponse(md, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      "Cache-Control": "public, max-age=300",
    },
  });
}
