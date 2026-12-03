/**
 * A cara do Zé de bigode — avatar expressivo para o chat e botão flutuante.
 * DESIGN.md §2.2: normal | pisca (cumplicidade) | hmm (não sei / pensar)
 */
export default function ZeFace({
  className = "size-8",
  expressao = "normal",
}: {
  className?: string;
  expressao?: "normal" | "pisca" | "hmm";
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      role="img"
      aria-label="Zé"
    >
      {/* Fundo circular quente + borda ink */}
      <circle cx="24" cy="24" r="22" fill="#edd98b" stroke="#1e1916" strokeWidth="2.8" />
      {/* Camisola verde */}
      <path d="M10.5 41.5 Q24 34 37.5 41.5 A22 22 0 0 1 10.5 41.5 Z" fill="#1b5e3a" />
      {/* Orelhas */}
      <circle cx="12.5" cy="24.5" r="3.2" fill="#f09c72" />
      <circle cx="35.5" cy="24.5" r="3.2" fill="#f09c72" />
      {/* Cabeça */}
      <circle cx="24" cy="24" r="12.8" fill="#f7b286" />
      {/* Cabelo */}
      <path
        d="M11.4 22.4 C11.6 13.6 17 9.6 24 9.6 C31 9.6 36.4 13.6 36.6 22.4 C34.8 18 31.6 15.8 24 15.8 C16.4 15.8 13.2 18 11.4 22.4 Z"
        fill="#5a2e1f"
      />
      {/* Sobrancelhas */}
      {expressao === "hmm" ? (
        <>
          <path d="M16.5 19.8 Q19 18.2 21.4 19.6" fill="none" stroke="#5a2e1f" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M26.6 18.4 Q29 17.4 31.5 19.2" fill="none" stroke="#5a2e1f" strokeWidth="1.9" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M16.5 19.4 Q19 18 21.4 19.2" fill="none" stroke="#5a2e1f" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M26.6 19.2 Q29 18 31.5 19.4" fill="none" stroke="#5a2e1f" strokeWidth="1.9" strokeLinecap="round" />
        </>
      )}
      {/* Olho esquerdo */}
      <circle cx="19.2" cy="23.2" r="1.8" fill="#3d1e14" />
      {/* Olho direito — aberto ou a piscar */}
      {expressao === "pisca" ? (
        <path
          d="M26.8 23.4 Q29.1 21 31.4 23.4"
          fill="none"
          stroke="#3d1e14"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      ) : (
        <circle cx="28.8" cy="23.2" r="1.8" fill="#3d1e14" />
      )}
      {/* Nariz */}
      <ellipse cx="24" cy="25.8" rx="2" ry="1.3" fill="#e28763" />
      {/* Bigode */}
      <path
        d="M24 27.3 C21.3 25.9 17.2 27 14.9 28.3 C16.3 31.6 20.9 31.8 24 29.8 C27.1 31.8 31.7 31.6 33.1 28.3 C30.8 27 26.7 25.9 24 27.3 Z"
        fill="#5a2e1f"
      />
      {/* Boca */}
      {expressao === "hmm" ? (
        <path d="M21 32.8 H27" fill="none" stroke="#b5593c" strokeWidth="1.7" strokeLinecap="round" />
      ) : (
        <path d="M20.6 32.2 Q24 34.5 27.4 32.2" fill="none" stroke="#b5593c" strokeWidth="1.7" strokeLinecap="round" />
      )}
    </svg>
  );
}
