"use client";

import type { ReactNode } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function ArtiklerLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-[color:var(--canvas)] text-[color:var(--ink)]">
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  );
}
