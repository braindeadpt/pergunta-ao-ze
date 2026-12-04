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
    logo: `${SITE_URL}/icons/icon-512.png`,
    description:
      "Respostas curadas sobre serviços públicos portugueses — cartão de cidadão, passaporte, segurança social, finanças, direitos do trabalho — com indicação das páginas oficiais. Projeto independente, não é um site do Estado.",
    // sameAs identifica o MESMO ente — o repo do projeto. O LinkedIn é do
    // mantenedor, não da organização: vai na relação founder (schema.org).
    sameAs: ["https://github.com/braindeadpt/pergunta-ao-ze"],
    founder: {
      "@type": "Person",
      name: "Pedro Póvoas",
      sameAs: "https://www.linkedin.com/in/pedropovoas/",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "feedback e correções",
      url: "https://github.com/braindeadpt/pergunta-ao-ze/issues",
    },
  };
}
