/**
 * Marca do Zé — selo circular com a cara do Zé de bigode.
 * Usado no header, footer e favicon (coerente com a personagem em todo o site).
 */
export default function ZeMark({
  className = "size-8",
  decorativo = false,
}: {
  className?: string;
  decorativo?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      aria-hidden={decorativo || undefined}
      role={decorativo ? undefined : "img"}
      aria-label={decorativo ? undefined : "Pergunta ao Zé"}
    >
      {/* Fundo selo verde institucional + borda tinta */}
      <circle cx="20" cy="20" r="18.5" fill="#1b5e3a" stroke="#1e1916" strokeWidth="2.5" />
      {/* Gola da camisola */}
      <path d="M9.5 34.5 Q20 28.5 30.5 34.5" fill="#13462a" />
      {/* Orelhas */}
      <circle cx="10.5" cy="20.5" r="2.6" fill="#f09c72" />
      <circle cx="29.5" cy="20.5" r="2.6" fill="#f09c72" />
      {/* Cabeça */}
      <circle cx="20" cy="20" r="10.5" fill="#f7b286" />
      {/* Cabelo */}
      <path
        d="M9.7 18.8 C9.8 11.5 14.2 8.2 20 8.2 C25.8 8.2 30.2 11.5 30.3 18.8 C28.8 15.2 26.2 13.4 20 13.4 C13.8 13.4 11.2 15.2 9.7 18.8 Z"
        fill="#5a2e1f"
      />
      {/* Sobrancelhas */}
      <path d="M14.2 16.4 Q16.2 15.3 18 16.2" fill="none" stroke="#5a2e1f" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M22 16.2 Q23.8 15.3 25.8 16.4" fill="none" stroke="#5a2e1f" strokeWidth="1.5" strokeLinecap="round" />
      {/* Olhos */}
      <circle cx="16.2" cy="19.3" r="1.45" fill="#3d1e14" />
      <circle cx="23.8" cy="19.3" r="1.45" fill="#3d1e14" />
      {/* Nariz */}
      <ellipse cx="20" cy="21.4" rx="1.6" ry="1.05" fill="#e28763" />
      {/* Bigode icónico */}
      <path
        d="M20 22.6 C17.8 21.5 14.5 22.4 12.6 23.4 C13.8 26.1 17.5 26.3 20 24.7 C22.5 26.3 26.2 26.1 27.4 23.4 C25.5 22.4 22.2 21.5 20 22.6 Z"
        fill="#5a2e1f"
      />
      {/* Sorriso */}
      <path d="M17.4 26.8 Q20 28.4 22.6 26.8" fill="none" stroke="#b5593c" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}
