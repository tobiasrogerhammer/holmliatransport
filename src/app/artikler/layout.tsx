"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { useState } from "react";

export default function ArtiklerLayout({ children }: { children: ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navLinks = [
    { href: "/#tjenester", label: "Tjenester" },
    { href: "/#anmeldelser", label: "Omtaler" },
    { href: "/#omrader", label: "Områder" },
    { href: "/#kontakt", label: "Kontakt" },
    { href: "/artikler", label: "Artikler" },
  ];

  return (
    <div className="min-h-screen bg-[#F7F6F3] text-[#1C1C1E]">
      <header className="sticky top-0 z-30 border-b border-[#d8d4cd] bg-[#F7F6F3]/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/" className="text-lg font-semibold">
            Holmlia Transport
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium lg:flex">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="transition-colors hover:text-[#4b4b4f]">
                {link.label}
              </Link>
            ))}
          </nav>
          <a
            href="tel:+4740000000"
            className="hidden rounded-full bg-[#1C1C1E] px-4 py-2 text-sm font-semibold text-white lg:inline-flex"
          >
            Ring oss
          </a>
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Lukk meny" : "Åpne meny"}
            aria-expanded={isMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1C1C1E] text-white lg:hidden"
          >
            {isMenuOpen ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
        {isMenuOpen && (
          <div className="absolute right-0 top-full z-40 w-60 max-w-full border-l border-b border-[#d8d4cd] bg-[#F7F6F3] p-3 shadow-lg lg:hidden">
            <nav className="grid divide-y divide-[#d8d4cd] text-base">
              {navLinks.map((link) => (
                <Link
                  key={`mobile-${link.href}`}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-lg px-2 py-2 hover:bg-[#ece9e2]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="mt-2 border-t border-[#d8d4cd] pt-2">
              <a
                href="tel:+4740000000"
                onClick={() => setIsMenuOpen(false)}
                className="inline-flex w-fit rounded-full bg-[#1C1C1E] px-4 py-2 text-sm font-semibold text-white"
              >
                Ring oss
              </a>
            </div>
          </div>
        )}
      </header>
      {children}
    </div>
  );
}
