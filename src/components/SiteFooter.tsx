import Link from "next/link";
import { siteConfig } from "@/config/site";

const footerHashLinks = [
  { href: "/#tjenester", label: "Tjenester" },
  { href: "/#bestill-tid", label: "Bestill tid" },
  { href: "/#forside-omtaler", label: "Google-omtaler" },
  { href: "/artikler", label: "Artikler" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-[color:var(--edge)] bg-[color:var(--surface)] pb-10">
      <div className="mx-auto grid max-w-3xl gap-8 px-4 py-10 sm:px-6 lg:max-w-5xl lg:grid-cols-2 lg:gap-12">
        <div className="space-y-2 text-sm text-muted-foreground">
          <p className="text-base font-semibold text-[color:var(--ink)]">{siteConfig.name}</p>
          <p>{siteConfig.locationLine}</p>
          <a href={`tel:${siteConfig.phone}`} className="block font-medium text-[color:var(--ink)] underline underline-offset-2">
            {siteConfig.phoneDisplay}
          </a>
          <a href={`mailto:${siteConfig.email}`} className="block font-medium text-[color:var(--ink)] underline underline-offset-2">
            {siteConfig.email}
          </a>
        </div>
        <nav className="flex flex-col gap-2 text-sm sm:items-end" aria-label="Bunntekst">
          {footerHashLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="w-fit font-medium text-[color:var(--ink)] underline underline-offset-2 sm:text-right"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noreferrer"
            className="w-fit font-medium text-[color:var(--ink)] underline underline-offset-2 sm:text-right"
          >
            Instagram
          </a>
        </nav>
      </div>
    </footer>
  );
}
