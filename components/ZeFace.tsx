/**
 * A cara do Zé 3D — avatar para o chat e botão flutuante.
 */
export default function ZeFace({
  className = "size-10",
  expressao: _expressao = "normal",
}: {
  className?: string;
  expressao?: "normal" | "pisca" | "hmm";
}) {
  return (
    <span
      className={`relative inline-flex shrink-0 items-end justify-center overflow-hidden rounded-full border-2 border-ink bg-amarelo-papel ${className}`}
      role="img"
      aria-label="Zé"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/ze/ze-avatar.webp"
        alt=""
        width={256}
        height={256}
        decoding="async"
        className="h-[92%] w-[92%] object-contain object-bottom"
      />
    </span>
  );
}
