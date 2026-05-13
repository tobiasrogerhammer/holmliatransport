"use client";

import Link from "next/link";
import { PhoneIcon } from "@/components/PhoneIcon";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";

const navItems = [
  { id: "tjenester", label: "Tjenester", hash: "#tjenester" },
  { id: "bestill-tid", label: "Bestill tid", hash: "#bestill-tid" },
  { id: "forside-omtaler", label: "Omtaler", hash: "#forside-omtaler" },
  { id: "omrader", label: "Områder", hash: "#omrader" },
  { id: "artikler", label: "Artikler", href: "/artikler" as const },
] as const;

function scrollToSection(sectionId: string) {
  const el = document.getElementById(sectionId);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const handleHashNav =
    (sectionId: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
      if (!isHome) return;
      event.preventDefault();
      setOpen(false);
      window.requestAnimationFrame(() => scrollToSection(sectionId));
    };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[color:var(--edge)] bg-[color:var(--canvas)]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:max-w-5xl">
          <Link
            href="/"
            className="min-h-11 min-w-0 shrink truncate text-base font-semibold tracking-tight text-[color:var(--ink)] sm:text-lg"
            onClick={closeMenu}
          >
            {siteConfig.name}
          </Link>

          <nav
            className="hidden items-center gap-1 text-sm font-medium text-muted-foreground lg:flex"
            aria-label="Hovedmeny"
          >
            {navItems.map((item) => {
              if ("href" in item) {
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    className="rounded-full px-3 py-2 transition-colors hover:bg-[color:var(--wash)] hover:text-[color:var(--ink)]"
                  >
                    {item.label}
                  </Link>
                );
              }
              const href = isHome ? item.hash : `/${item.hash}`;
              return (
                <a
                  key={item.id}
                  href={href}
                  onClick={handleHashNav(item.id)}
                  className="rounded-full px-3 py-2 transition-colors hover:bg-[color:var(--wash)] hover:text-[color:var(--ink)]"
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${siteConfig.phone}`}
              className="hidden min-h-11 min-w-0 items-center justify-center gap-2 rounded-full bg-[color:var(--ink)] px-4 text-sm font-semibold text-[color:var(--canvas)] lg:inline-flex lg:min-w-[10.5rem] lg:px-7"
            >
              <PhoneIcon className="h-4 w-4 shrink-0" />
              Ring
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Lukk meny" : "Åpne meny"}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[color:var(--edge)] bg-[color:var(--canvas)] text-[color:var(--ink)] lg:hidden"
            >
              {open ? (
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div
          className="fixed inset-0 z-[200] flex justify-end lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobilmeny"
        >
          <button
            type="button"
            className="absolute inset-0 bg-[color:var(--ink)]/35 backdrop-blur-[2px]"
            onClick={closeMenu}
            aria-label="Lukk meny"
          />
          <div
            id="mobile-nav"
            className="relative z-[1] flex h-full min-h-0 w-[min(20rem,88vw)] flex-col border-l border-[color:var(--edge)] bg-[color:var(--canvas)] pt-[max(0.75rem,env(safe-area-inset-top))] shadow-[-12px_0_32px_rgba(0,0,0,0.12)] motion-safe:animate-[mobile-nav-drawer_0.28s_ease-out_both]"
          >
            <div className="flex items-center justify-between border-b border-[color:var(--edge)] px-4 pb-3">
              <span className="text-sm font-semibold text-[color:var(--ink)]">Meny</span>
              <button
                type="button"
                onClick={closeMenu}
                className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-[color:var(--edge)] bg-[color:var(--surface)] text-[color:var(--ink)]"
                aria-label="Lukk meny"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <nav className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto px-2 py-3" aria-label="Mobilmeny">
              {navItems.map((item) => {
                if ("href" in item) {
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={closeMenu}
                      className="flex min-h-12 items-center rounded-lg px-3 text-base font-medium text-[color:var(--ink)] active:bg-[color:var(--wash)]"
                    >
                      {item.label}
                    </Link>
                  );
                }
                const href = isHome ? item.hash : `/${item.hash}`;
                return (
                  <a
                    key={item.id}
                    href={href}
                    onClick={handleHashNav(item.id)}
                    className="flex min-h-12 items-center rounded-lg px-3 text-base font-medium text-[color:var(--ink)] active:bg-[color:var(--wash)]"
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href={`tel:${siteConfig.phone}`}
                onClick={closeMenu}
                className="mt-2 flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[color:var(--accent)] px-4 text-base font-semibold text-[color:var(--accent-ink)] shadow-sm active:opacity-90"
              >
                <PhoneIcon className="h-5 w-5 shrink-0" />
                Ring
              </a>
            </nav>
          </div>
        </div>
      ) : null}
    </>
  );
}
