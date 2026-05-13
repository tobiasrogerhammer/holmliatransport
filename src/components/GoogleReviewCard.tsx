function initialsFromAuthor(author: string) {
  const parts = author.split(/\s+/).filter(Boolean);
  const skip = new Set(["fra", "from", "på"]);
  const meaningful = parts.filter((p) => !skip.has(p.toLowerCase()));
  const letters = meaningful
    .slice(0, 2)
    .map((w) => w[0] ?? "")
    .join("");
  return letters.toUpperCase() || "?";
}

type GoogleReviewCardProps = {
  quote: string;
  author: string;
};

/**
 * Kompakt kort inspirert av Google Maps / Google Business omtaler (flate farger, ingen logo-etterligning).
 */
export function GoogleReviewCard({ quote, author }: GoogleReviewCardProps) {
  const initials = initialsFromAuthor(author);

  return (
    <article className="rounded-xl border border-[color:var(--edge-strong)] bg-[color:var(--canvas)] p-4 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_4px_12px_rgba(0,0,0,0.04)] sm:p-5 lg:rounded-2xl lg:p-6 lg:shadow-[0_4px_24px_rgba(20,20,19,0.07)]">
      <div className="flex gap-3 sm:gap-4">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1a73e8] text-sm font-semibold text-white"
          aria-hidden
        >
          {initials}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className="font-semibold text-[color:var(--ink)]">{author}</span>
            <span className="text-xs font-medium text-muted-foreground">Google</span>
          </div>
          <p className="mt-1 flex items-center gap-1.5 text-[#e37400]" aria-label="5 av 5 stjerner">
            <span className="text-base leading-none" aria-hidden>
              ★★★★★
            </span>
            <span className="text-xs font-medium text-muted-foreground">5,0</span>
          </p>
          <blockquote className="mt-3 border-l-2 border-[color:var(--edge-strong)] pl-3">
            <p className="text-pretty text-sm leading-relaxed text-[color:var(--ink)] sm:text-base">
              {quote}
            </p>
          </blockquote>
        </div>
      </div>
    </article>
  );
}
