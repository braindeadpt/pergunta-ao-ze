/**
 * Content negotiation para agentes: o middleware reencaminha pedidos com
 * Accept: text/markdown para aqui com ?path=<pathname original>.
 * /p/<id> e /en/p/<id> devolvem a resposta curada em Markdown;
 * as restantes páginas devolvem uma descrição genérica do site.
 */
import { NextRequest, NextResponse } from "next/server";
import { markdownGenerico, respostaEmMarkdown } from "@/lib/agentsearch";

export const dynamic = "force-dynamic";

export function GET(req: NextRequest) {
  // O middleware envia o path original em x-ze-md-path (query no rewrite
  // não chega sempre ao handler); o param ?path= fica como fallback.
  const raw =
    req.headers.get("x-ze-md-path") ??
    req.nextUrl.searchParams.get("path") ??
    "/";
  const path = (raw.replace(/\/+$/, "") || "/").slice(0, 200);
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
