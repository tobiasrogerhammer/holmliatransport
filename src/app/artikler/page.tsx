import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "SEO-artikler | Holmlia Transport",
  description:
    "Artikler om flyttehjelp, IKEA-kjøring, søppelhenting og varetransport i Holmlia, Oslo og Akershus.",
};

const articles = [
  {
    title: "Flyttehjelp i Holmlia: Slik planlegger du en effektiv flyttedag",
    category: "Flytting",
    href: "/artikler/flyttehjelp-holmlia",
    blurb:
      "Lokale tips om planlegging, tidspunkt og tilgang — slik får du en roligere flyttedag på Holmlia og i nærområdet.",
  },
  {
    title: "IKEA-kjøring i Oslo: Fra varehus til hjem på tryggeste måte",
    category: "IKEA",
    href: "/artikler/ikea-kjoring-oslo",
    blurb:
      "Hva du bør avtale på forhånd, henting i varehus og levering hjem — uten stress og unødvendige turer.",
  },
  {
    title: "Søppelhenting i Akershus: Hva kan hentes og hvordan bestille",
    category: "Søppel",
    href: "/artikler/soppelhenting-akershus",
    blurb:
      "Når bortkjøring lønner seg, hva vi kan ta med, og hvordan du enklest får avtalt henting.",
  },
] as const;

export default function ArticlesPage() {
  return (
    <main className="flex-1 border-b border-[color:var(--edge)] bg-white px-4 py-12 sm:px-6 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-3xl lg:max-w-5xl">
        <Link
          href="/"
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[color:var(--edge-strong)] bg-[color:var(--canvas)] px-4 py-2 text-sm font-semibold text-[color:var(--ink)] shadow-sm transition-colors hover:border-[color:var(--accent)]/40 hover:bg-[color:var(--wash)]"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Til forsiden
        </Link>

        <p className="mt-8 text-xs font-semibold uppercase tracking-wider text-muted-foreground lg:mt-10">
          Kunnskapsbank
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[color:var(--ink)] sm:text-4xl lg:text-[2.25rem] lg:leading-tight">
          Artikler
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground lg:mt-5 lg:text-[1.05rem]">
          Her deler vi råd om flytting, søppelhenting og transport i Oslo og Akershus — for en enklere
          planlegging av oppdraget ditt.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-6">
          {articles.map((article) => (
            <Link
              key={article.href}
              href={article.href}
              className="group flex min-h-full flex-col rounded-xl border border-[color:var(--edge-strong)] bg-[color:var(--canvas)] p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-[color:var(--accent)]/35 hover:shadow-md sm:p-6 lg:rounded-2xl lg:p-6 lg:shadow-[0_2px_10px_rgba(0,0,0,0.04)]"
            >
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[color:var(--accent)]">
                {article.category}
              </span>
              <span className="mt-2 text-lg font-semibold leading-snug text-[color:var(--ink)] transition-colors group-hover:text-[color:var(--accent-ink)]">
                {article.title}
              </span>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{article.blurb}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[color:var(--accent-ink)]">
                Les artikkelen
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden
                >
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
