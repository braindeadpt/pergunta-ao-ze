import type { MetadataRoute } from "next";
import { TEMAS } from "@/lib/data/temas";
import { temPaginaEn } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

const BASE = SITE_URL;

export default function sitemap(): MetadataRoute.Sitemap {
  // Páginas estáticas sem lastModified — meter a data do build em todos os
  // URLs é pior que omitir: os motores ignoram lastmod quando é sempre
  // "hoje". As /p/<id> usam o verificadoEm curado, que é uma data real.
  const rotas = ["", "/chat", "/fontes", "/p", "/prazos", "/privacidade", "/termos", "/sobre"];
  const paginas: MetadataRoute.Sitemap = rotas.map((rota) => ({
    url: `${BASE}${rota}`,
    changeFrequency: "weekly",
    priority: rota === "" ? 1 : 0.7,
  }));
  paginas.push({
    url: `${BASE}/en/p`,
    changeFrequency: "monthly",
    priority: 0.6,
  });
  for (const tema of TEMAS) {
    for (const p of tema.perguntas) {
      const verificado = p.resposta.verificadoEm
        ? new Date(`${p.resposta.verificadoEm}T00:00:00Z`)
        : undefined;
      paginas.push({
        url: `${BASE}/p/${p.id}`,
        ...(verificado && { lastModified: verificado }),
        changeFrequency: "monthly",
        priority: 0.6,
      });
      if (temPaginaEn(p.id)) {
        paginas.push({
          url: `${BASE}/en/p/${p.id}`,
          ...(verificado && { lastModified: verificado }),
          changeFrequency: "monthly",
          priority: 0.5,
        });
      }
    }
  }
  return paginas;
}
