/**
 * Endpoint de pesquisa para agentes (convenção "Search for Agents").
 *
 *   GET /.well-known/search?q={pergunta}&lang={pt|en}&limit={1..10}
 *
 * Devolve os resultados curados do Zé em Markdown. O método QUERY do
 * RFC 10008 fica de fora de propósito: o pipeline do Next/Vercel não
 * entrega o corpo de métodos não-standard ao handler (testado — chega
 * vazio mesmo com Content-Length correto), e uma implementação partida
 * é pior que um 405 honesto. O Accept-Query segue a referência da
 * Cloudflare, que também o envia em respostas GET.
 */
import { NextRequest, NextResponse } from "next/server";
import { resultadosEmMarkdown } from "@/lib/agentsearch";

export const dynamic = "force-dynamic";

const HEADERS_MD = {
  "Content-Type": "text/markdown; charset=utf-8",
  "Accept-Query": "text/plain, application/json",
  "Cache-Control": "public, max-age=300",
};

function responder(q: string, lang: "pt" | "en", limite: number) {
  const qLimpo = q.trim().slice(0, 300);
  if (!qLimpo) {
    return new NextResponse("Missing required query: q", {
      status: 400,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Accept-Query": HEADERS_MD["Accept-Query"],
      },
    });
  }
  return new NextResponse(resultadosEmMarkdown(qLimpo, lang, limite), {
    headers: HEADERS_MD,
  });
}

function parametros(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const limite = Number(sp.get("limit") ?? 5);
  return {
    lang: sp.get("lang") === "en" ? ("en" as const) : ("pt" as const),
    limite: Number.isFinite(limite) ? limite : 5,
  };
}

export function GET(req: NextRequest) {
  const { lang, limite } = parametros(req);
  return responder(req.nextUrl.searchParams.get("q") ?? "", lang, limite);
}
