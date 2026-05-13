import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "SEO-artikler | Holmlia Transport",
  description:
    "Artikler om flyttehjelp, IKEA-kjoring, soppelhenting og varetransport i Holmlia, Oslo og Akershus.",
};

const articleIdeas = [
  {
    title: "Flyttehjelp i Holmlia: Slik planlegger du en effektiv flyttedag",
    category: "Flyttehjelp",
    href: "/artikler/flyttehjelp-holmlia",
    status: "Les artikkel",
  },
  {
    title: "IKEA-kjoring i Oslo: Fra varehus til hjem pa tryggeste mate",
    category: "IKEA-kjoring",
    href: "/artikler/ikea-kjoring-oslo",
    status: "Les artikkel",
  },
  {
    title: "Soppelhenting i Akershus: Hva kan hentes og hvordan bestille",
    category: "Soppelhenting",
    href: "/artikler/soppelhenting-akershus",
    status: "Les artikkel",
  },
];

export default function ArticlesPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-4xl px-4 py-10 sm:px-6">
      <p className="inline-flex rounded-full px-3 py-1 text-xs font-semibold text-white">
        <Link href="/" className="inline-flex items-center text-sm font-semibold text-black underline decoration-2 underline-offset-4">← Gå tilbake</Link>
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        Våre artikler
      </h1>
      <p className="mt-3 text-base leading-7 text-slate-700">
      I våre artikler deler vi nyttige råd, og tips om flytting, søppelhenting, og transport i Oslo og Akershus. Målet er å gjøre det enklere for deg å planlegge oppdraget og velge riktig løsning.
      </p>

      <section className="mt-8 grid gap-3">
        {articleIdeas.map((article) => (
          <article key={article.title} className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              {article.category}
            </p>
            <h2 className="mt-1 text-lg font-semibold">{article.title}</h2>
            {article.href ? (
              <a
                href={article.href}
                className="mt-2 inline-flex text-sm font-semibold text-slate-900 underline decoration-2 underline-offset-4"
              >
                {article.status}
              </a>
            ) : (
              <p className="mt-2 text-sm text-slate-700">{article.status}.</p>
            )}
          </article>
        ))}
      </section>
    </main>
  );
}
