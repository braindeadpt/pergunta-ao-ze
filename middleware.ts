import { NextRequest, NextResponse } from "next/server";
import { aceitaMarkdown } from "@/lib/agentsearch";

/**
 * Content negotiation para agentes: pedidos que anunciam
 * Accept: text/markdown recebem a página em Markdown
 * (resposta curada em /p/<id>, descrição genérica nas restantes).
 * Páginas normais de browser não são afetadas.
 * Os filtros ficam em código — o matcher fica largo de propósito
 * (regex de exclusão com \. escapado perde o escape na compilação).
 * O path original viaja no header x-ze-md-path: query strings
 * adicionadas no rewrite nem sempre chegam ao route handler.
 */
export const config = { matcher: "/:path*" };

export default function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  // APIs, assets do Next e ficheiros estáticos (têm "." no nome —
  // cobre .well-known, robots.txt, icon.svg, etc.) seguem normal.
  if (
    pathname.startsWith("/api/") ||
    pathname.startsWith("/_next") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }
  const accept = req.headers.get("accept") ?? "";
  if (!aceitaMarkdown(accept)) return NextResponse.next();
  const headers = new Headers(req.headers);
  headers.set("x-ze-md-path", pathname);
  return NextResponse.rewrite(new URL("/api/markdown", req.nextUrl), {
    request: { headers },
  });
}
