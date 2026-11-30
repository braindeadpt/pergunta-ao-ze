/**
 * Endpoint de pesquisa para agentes (estilo "Search for Agents").
 * GET /.well-known/search?q={pergunta}&lang={pt|en}&limit={1..10}
 * Devolve os resultados curados do Zé em Markdown.
 */
import { NextRequest, NextResponse } from "next/server";
import { resultadosEmMarkdown } from "@/lib/agentsearch";

export const dynamic = "force-dynamic";

export function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const q = (sp.get("q") ?? "").trim().slice(0, 300);
  if (!q) {
    return new NextResponse("Missing required query parameter: q", {
      status: 400,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
  const lang = sp.get("lang") === "en" ? "en" : "pt";
  const limite = Number(sp.get("limit") ?? 5);
  const md = resultadosEmMarkdown(q, lang, Number.isFinite(limite) ? limite : 5);
  return new NextResponse(md, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  });
}
