import type { Metadata } from "next";
import ZePersonagem from "@/components/ZePersonagem";
import { jsonLdOrganizacao } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Sobre o projeto",
  description:
    "O que é o Pergunta ao Zé, para quem é, quem o faz e como o contactar — projeto independente e aberto, não é um site do Estado.",
};

export default function SobrePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdOrganizacao()),
        }}
      />
      <div className="flex items-start justify-between gap-6">
        <div>
          <p className="font-mono text-sm font-bold uppercase tracking-[0.25em] text-carimbo-tinta">
            ▸ Impresso Z-05 · identificação do balcão
          </p>
          <h1 className="mt-2 font-display text-4xl uppercase tracking-tight sm:text-5xl">
            Sobre o projeto
          </h1>
        </div>
        <div className="relative hidden shrink-0 sm:block">
          <ZePersonagem estado="pensar" className="w-28" />
          <span
            aria-hidden
            className="carimbo absolute -left-8 top-16 rotate-[-8deg] bg-white text-xs"
          >
            Não é do Estado
          </span>
        </div>
      </div>

      <div className="prose-ze mt-8 space-y-8 text-[1.05rem] leading-relaxed text-stone-800">
        <section>
          <h2 className="font-display text-2xl uppercase tracking-tight text-ink">
            O que é
          </h2>
          <p className="mt-2">
            O Pergunta ao Zé é um projeto independente e de código aberto que
            responde, em português simples, a perguntas sobre serviços públicos
            portugueses — cartão de cidadão, passaporte, segurança social,
            finanças, saúde, direitos do trabalho. Cada resposta é curada à
            mão, indica os passos concretos e aponta sempre para a página
            oficial onde as coisas se tratam, com a data em que foi verificada.
          </p>
          <p className="mt-2">
            Não é um site do Estado português e não fala em nome de nenhuma
            entidade pública — aponta para as fontes oficiais, que são sempre
            elas que mandam.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl uppercase tracking-tight text-ink">
            Para quem é
          </h2>
          <p className="mt-2">
            Para quem vive em Portugal e se perde na burocracia — e para a
            diáspora: a maioria das respostas tem versão em inglês para
            emigrantes e estrangeiros que lidam com os serviços portugueses à
            distância.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl uppercase tracking-tight text-ink">
            Quem faz
          </h2>
          <p className="mt-2">
            O projeto é feito por{" "}
            <a
              href="https://www.linkedin.com/in/pedropovoas/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ink underline decoration-band-verde decoration-2 underline-offset-2 hover:bg-form-amarelo/40"
            >
              Pedro Póvoas
            </a>
            , em Portugal, e o código é aberto: está todo no{" "}
            <a
              href="https://github.com/braindeadpt/pergunta-ao-ze"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ink underline decoration-band-verde decoration-2 underline-offset-2 hover:bg-form-amarelo/40"
            >
              GitHub
            </a>
            , incluindo as respostas curadas e as datas de verificação.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl uppercase tracking-tight text-ink">
            Contacto e correções
          </h2>
          <p className="mt-2">
            Encontraste um erro, uma resposta desatualizada ou falta um tema?
            O canal direto é o GitHub:{" "}
            <a
              href="https://github.com/braindeadpt/pergunta-ao-ze/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ink underline decoration-band-verde decoration-2 underline-offset-2 hover:bg-form-amarelo/40"
            >
              github.com/braindeadpt/pergunta-ao-ze/issues
            </a>{" "}
            — há modelos para reportar erro e para sugerir tema. Cada correção
            entra com a fonte oficial que a confirma.
          </p>
        </section>
      </div>
    </div>
  );
}
