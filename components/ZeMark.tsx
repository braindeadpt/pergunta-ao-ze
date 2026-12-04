/**
 * Marca do Zé — selo circular com a cara do Zé 3D.
 * Usado no header e footer (coerente com a personagem em todo o site).
 */
export default function ZeMark({
  className = "size-10",
  decorativo = false,
}: {
  className?: string;
  decorativo?: boolean;
}) {
  return (
    <span
      className={`relative inline-flex shrink-0 items-end justify-center overflow-hidden rounded-full border-2 border-ink bg-band-verde ${className}`}
      aria-hidden={decorativo || undefined}
      role={decorativo ? undefined : "img"}
      aria-label={decorativo ? undefined : "Pergunta ao Zé"}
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
