import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Speckdec brand mark, an engineered "S" monogram built from a stacked
 * I-beam / blueprint motif, paired with the wordmark.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
      <rect x="2" y="2" width="44" height="44" rx="10" className="fill-charcoal-3" />
      <rect
        x="2.5"
        y="2.5"
        width="43"
        height="43"
        rx="9.5"
        className="stroke-steel/40"
        strokeWidth="1"
        fill="none"
      />
      {/* stacked beams forming an S */}
      <path
        d="M14 15h20M14 15v5h14v8H14v5h20"
        className="stroke-ember"
        strokeWidth="3.4"
        strokeLinecap="square"
      />
      <circle cx="34" cy="33" r="2" className="fill-steel-2" />
    </svg>
  );
}

export function Logo({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <Link href="/" className={cn("group flex items-center gap-3", className)} aria-label="Speckdec, home">
      <LogoMark className="size-9 shrink-0 transition-transform duration-500 group-hover:rotate-3" />
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-lg font-semibold tracking-tight text-paper">
            Speckdec
          </span>
          <span className="font-mono text-[0.58rem] uppercase tracking-[0.34em] text-concrete-3">
            Constructions
          </span>
        </span>
      )}
    </Link>
  );
}
