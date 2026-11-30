/**
 * JSON-LD da organização/projeto — sinais de quem está por trás do site,
 * para agentes e motores de resposta poderem citar com confiança.
 */
import { SITE_URL } from "./site.ts";

export function jsonLdOrganizacao() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Pergunta ao Zé",
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    description:
      "Respostas curadas sobre serviços públicos portugueses — cartão de cidadão, passaporte, segurança social, finanças, direitos do trabalho — com indicação das páginas oficiais. Projeto independente, não é um site do Estado.",
    sameAs: [
      "https://github.com/braindeadpt/pergunta-ao-ze",
      "https://www.linkedin.com/in/pedropovoas/",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "feedback e correções",
      url: "https://github.com/braindeadpt/pergunta-ao-ze/issues",
    },
  };
}
