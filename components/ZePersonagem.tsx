"use client";

import { useEffect, useState } from "react";

/**
 * O Zé completo — personagem ilustrada de bigode unificada (site + reels).
 * DESIGN.md §2.2: estados acenar | normal | pensar | carimbar | panico | aliviado.
 * Quando `interativo` está ativo (hero), clicar no Zé troca a pose com
 * squash & stretch e mostra uma dica curta de balcão.
 */
export type EstadoZe = "acenar" | "normal" | "pensar" | "carimbar" | "panico" | "aliviado";

const POSES: Record<
  EstadoZe,
  {
    src: string;
    w: number;
    h: number;
    anim: string;
    alt: string;
    video?: { webm: string; mov: string };
  }
> = {
  acenar: {
    src: "/ze/ze-acenar.webp",
    w: 512,
    h: 512,
    anim: "",
    alt: "O Zé a acenar com uma senha de papel na mão",
    video: {
      webm: "/ze/ze-acenar.webm",
      mov: "/ze/ze-acenar.mov",
    },
  },
  normal: {
    src: "/ze/ze-aponta.webp",
    w: 236,
    h: 512,
    anim: "ze-breathe",
    alt: "O Zé a apontar com um sorriso",
  },
  carimbar: {
    src: "/ze/ze-telemovel.webp",
    w: 274,
    h: 512,
    anim: "ze-breathe",
    alt: "O Zé a mostrar a página oficial no telemóvel",
  },
  pensar: {
    src: "/ze/ze-ombros.webp",
    w: 395,
    h: 512,
    anim: "ze-wobble",
    alt: "O Zé a pensar com os braços abertos",
  },
  panico: {
    src: "/ze/ze-ombros.webp",
    w: 395,
    h: 512,
    anim: "ze-wobble",
    alt: "O Zé surpreendido no meio dos papéis",
  },
  aliviado: {
    src: "/ze/ze-salta.webp",
    w: 317,
    h: 512,
    anim: "ze-jump",
    alt: "O Zé a saltar de alívio",
  },
};

const CICLO_HERO: { estado: EstadoZe; fala: string }[] = [
  { estado: "acenar", fala: "Pergunta. Eu já esperei nas filas por ti." },
  { estado: "carimbar", fala: "Tratas metade disto no sofá." },
  { estado: "aliviado", fala: "Zero senhas. Zero carimbos." },
  { estado: "pensar", fala: "Qual é a repartição? Deixa comigo." },
  { estado: "normal", fala: "Dá cá a dúvida — eu trato do resto." },
];

export default function ZePersonagem({
  estado = "normal",
  olhosVivos = false,
  interativo = false,
  className = "w-full",
}: {
  estado?: EstadoZe;
  olhosVivos?: boolean;
  interativo?: boolean;
  className?: string;
}) {
  const [cicloIdx, setCicloIdx] = useState(0);
  const [trocaKey, setTrocaKey] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [videoErro, setVideoErro] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const ativo = interativo || olhosVivos;
  const estadoAtual = ativo ? CICLO_HERO[cicloIdx].estado : estado;
  const falaAtual = ativo ? CICLO_HERO[cicloIdx].fala : null;
  const pose = POSES[estadoAtual];
  const usarVideo = Boolean(pose.video) && !reducedMotion && !videoErro;

  const trocarPose = () => {
    if (!ativo) return;
    setCicloIdx((i) => (i + 1) % CICLO_HERO.length);
    setTrocaKey((k) => k + 1);
  };

  const renderMedia = (imgClassName: string, decorative: boolean) => {
    if (usarVideo && pose.video) {
      return (
        <video
          key={pose.video.webm}
          autoPlay
          loop
          muted
          playsInline
          disablePictureInPicture
          preload="auto"
          poster={pose.src}
          width={pose.w}
          height={pose.h}
          aria-label={decorative ? undefined : pose.alt}
          aria-hidden={decorative || undefined}
          onError={() => setVideoErro(true)}
          className={imgClassName}
        >
          <source src={pose.video.mov} type='video/mp4; codecs="hvc1"' />
          <source src={pose.video.webm} type="video/webm" />
        </video>
      );
    }

    return (
      <img
        src={pose.src}
        alt={decorative ? "" : pose.alt}
        width={pose.w}
        height={pose.h}
        decoding="async"
        className={`${pose.anim} ${imgClassName}`}
      />
    );
  };

  if (ativo) {
    return (
      <div className={`relative flex flex-col items-center ${className}`}>
        {/* Balão de fala interativo — muda ao clicar no Zé */}
        <div
          aria-live="polite"
          aria-atomic="true"
          className="relative z-10 mb-3 max-w-[260px] lg:mb-4 lg:max-w-[320px]"
        >
          <div
            key={`fala-${trocaKey}`}
            className="ze-pose-pop relative rounded-xl border-2 border-ink bg-white px-4 py-2.5 text-center shadow-[4px_4px_0_#1e1916] lg:px-5 lg:py-3"
          >
            <p className="font-mono text-xs font-bold leading-snug text-ink sm:text-[13px] lg:text-sm">
              “{falaAtual}”
            </p>
            <span
              aria-hidden="true"
              className="absolute -bottom-2 left-1/2 size-3.5 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-ink bg-white"
            />
          </div>
        </div>

        {/* Palco do Zé — clicável para trocar de pose */}
        <button
          type="button"
          onClick={trocarPose}
          aria-label="Tocar no Zé para mudar de expressão"
          className="group relative flex flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-band-verde"
        >
          {/* Halo quente de repartição atrás do Zé */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-11 size-60 rounded-full border-2 border-ink bg-amarelo-papel shadow-[6px_6px_0_#1e1916] transition-transform duration-200 sm:size-72 lg:bottom-12 lg:size-[340px] xl:size-[370px] md:group-hover:scale-[1.03]"
          />

          {/* Personagem */}
          <div
            key={usarVideo ? "pose-video" : `pose-${trocaKey}`}
            className={`${usarVideo ? "" : "ze-pose-pop "}relative z-10`}
          >
            {renderMedia(
              usarVideo
                ? "h-72 w-auto select-none object-contain drop-shadow-[0_6px_0_rgba(30,25,22,0.16)] sm:h-80 lg:h-[420px] xl:h-[460px]"
                : "h-64 w-auto select-none object-contain drop-shadow-[0_6px_0_rgba(30,25,22,0.16)] sm:h-72 lg:h-[370px] xl:h-[400px]",
              false
            )}
          </div>

          {/* Sombra no chão */}
          <div
            aria-hidden="true"
            className="relative z-10 -mt-2 h-3.5 w-40 rounded-full bg-ink/18 lg:h-4 lg:w-56"
          />

          <span className="mt-5 font-mono text-[11px] font-bold uppercase tracking-widest text-stone-600 transition-colors group-hover:text-ink lg:text-xs">
            toca no Zé ↻
          </span>
        </button>
      </div>
    );
  }

  return (
    <div className={`relative inline-flex items-end justify-center ${className}`} aria-hidden="true">
      {estadoAtual === "panico" && (
        <svg
          viewBox="0 0 180 120"
          className="pointer-events-none absolute -top-4 inset-x-0 z-10 w-full"
          fill="#fff"
          stroke="#1e1916"
          strokeWidth="2.5"
        >
          <rect x="10" y="22" width="26" height="18" rx="2" transform="rotate(-18 23 31)" />
          <rect x="142" y="14" width="26" height="18" rx="2" transform="rotate(15 155 23)" />
          <rect x="150" y="64" width="22" height="15" rx="2" transform="rotate(28 161 71)" />
        </svg>
      )}
      {renderMedia(
        "h-auto w-full max-h-80 select-none object-contain drop-shadow-[0_4px_0_rgba(30,25,22,0.15)] lg:max-h-96",
        true
      )}
    </div>
  );
}
