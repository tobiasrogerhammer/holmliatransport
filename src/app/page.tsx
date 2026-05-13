"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { CalendarIcon } from "@/components/CalendarIcon";
import { BookingRequestModal } from "@/components/BookingRequestModal";
import { PhoneIcon } from "@/components/PhoneIcon";
import { GoogleReviewCard } from "@/components/GoogleReviewCard";
import { CalendarBooking } from "@/components/CalendarBooking";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getGoogleCalendarBookingUrl, siteConfig } from "@/config/site";

const phone = siteConfig.phone;
const email = siteConfig.email;

const services = [
  {
    id: "ikea-kjoring",
    title: "IKEA-kjøring",
    hourlyPrice: "799 kr/t",
    description:
      "Vi henter varer på IKEA, kjører trygt hjem og kan bære opp i etasje ved behov. Passer små og mellomstore handler – du slipper leiebil og tung bæring.",
  },
  {
    id: "soppelhenting",
    title: "Søppelhenting",
    hourlyPrice: "849 kr/t",
    description:
      "Rask bortkjøring av avfall, møbler og annet du vil bli kvitt. Vi kommer til avtalt tid, laster og kjører bort – nyttig ved rydding, oppussing eller flytting.",
  },
  {
    id: "flyttehjelp",
    title: "Flyttehjelp",
    hourlyPrice: "899 kr/t",
    description:
      "Effektiv flyttehjelp for privat og bedrift i Oslo og Akershus: bæring, lasting og lossing, pluss hjelp til å planlegge flyttedagen. Kvelder og helger etter avtale.",
  },
  {
    id: "varetransport",
    title: "Varetransport",
    hourlyPrice: "849 kr/t",
    description:
      "Fleksibel varetransport for butikk, kontor og privat: lokale leveranser i Oslo og Akershus, ofte samme dag når vi har kapasitet, med trygg håndtering underveis.",
  },
] as const;

const reviews = [
  { quote: "Presise og hyggelige fra start til slutt.", author: "Kunde fra Holmlia" },
  { quote: "Alt gikk på tid, og kommunikasjonen var veldig god.", author: "Kunde fra Bjørndal" },
  {
    quote: "Anbefales for flytting. Effektivt og profesjonelt team.",
    author: "Kunde fra Nordstrand",
  },
  { quote: "God pris og rask respons, akkurat det vi trengte.", author: "Kunde fra Mortensrud" },
] as const;

const articleLinks = [
  {
    title: "Flyttehjelp i Holmlia",
    href: "/artikler/flyttehjelp-holmlia",
    blurb: "Lokale tips, tidsbruk og hva som er smart å avtale før flyttedagen.",
  },
  {
    title: "IKEA-kjøring i Oslo",
    href: "/artikler/ikea-kjoring-oslo",
    blurb: "Planlegging av henting, vekt og adkomst – slik går kjøringen smidigere.",
  },
  {
    title: "Søppelhenting i Akershus",
    href: "/artikler/soppelhenting-akershus",
    blurb: "Når bortkjøring lønner seg, og hvordan vi hjelper deg med rydding og tunge lass.",
  },
] as const;

export default function Home() {
  const [heroReviewIndex, setHeroReviewIndex] = useState(0);
  const [heroTouchStartX, setHeroTouchStartX] = useState<number | null>(null);
  const [bookingHelpModalOpen, setBookingHelpModalOpen] = useState(false);
  const [bookingModalKey, setBookingModalKey] = useState(0);
  const [bookingModalPrefill, setBookingModalPrefill] = useState("");

  useEffect(() => {
    const interval = window.setInterval(() => {
      setHeroReviewIndex((prev) => (prev + 1) % reviews.length);
    }, 5200);
    return () => window.clearInterval(interval);
  }, []);

  const showPreviousHeroReview = () => {
    setHeroReviewIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const showNextHeroReview = () => {
    setHeroReviewIndex((prev) => (prev + 1) % reviews.length);
  };

  const handleHeroReviewTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    setHeroTouchStartX(event.touches[0]?.clientX ?? null);
  };

  const handleHeroReviewTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (heroTouchStartX === null) return;
    const touchEndX = event.changedTouches[0]?.clientX ?? heroTouchStartX;
    const swipeDistance = touchEndX - heroTouchStartX;
    const minimumSwipeDistance = 40;
    if (swipeDistance <= -minimumSwipeDistance) showNextHeroReview();
    else if (swipeDistance >= minimumSwipeDistance) showPreviousHeroReview();
    setHeroTouchStartX(null);
  };

  return (
    <div className="flex min-h-dvh flex-col bg-[color:var(--canvas)] text-[color:var(--ink)]">
      <SiteHeader />

      <main id="top" className="flex-1">
        {/* Hero: flat gulfarge (bakgrunn + bånd + detaljer), ingen gradient */}
        <section className="border-b border-[color:var(--hero-band)] bg-[color:var(--hero-bg)] px-4 pb-12 pt-0 sm:px-6 sm:pb-14 lg:pb-[4.5rem]">
          <div
            className="-mx-4 mb-8 h-2 bg-[color:var(--hero-band)] sm:-mx-6 sm:mb-10 lg:mb-12"
            aria-hidden
          />
          <div className="mx-auto max-w-3xl lg:max-w-5xl">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.95fr)] lg:items-center lg:gap-14">
              <div>
                <h1 className="mt-4 text-pretty text-[clamp(1.75rem,6vw,2.75rem)] font-bold leading-[1.12] tracking-tight lg:mt-2 lg:max-w-[22ch] lg:text-[clamp(2rem,2.8vw,2.75rem)]">
                  Trygg transport for privatpersoner og bedrifter på Holmlia.
                </h1>
                <div className="mt-3 h-1 w-14 bg-[color:var(--hero-band)]" aria-hidden />
                <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                  Vi hjelper deg med flytting, IKEA-kjøring, søppelhenting og varetransport, vi har faste
                  priser og rask respons.
                </p>
                <div className="mt-6 flex flex-row items-stretch gap-2 sm:gap-3">
                  <a
                    href={`tel:${phone}`}
                    className="flex min-h-12 min-w-0 flex-1 items-center justify-center gap-2 rounded-full bg-[color:var(--hero-band)] px-3 text-sm font-semibold text-[color:var(--accent-ink)] ring-2 ring-[color:var(--hero-band)] ring-offset-2 ring-offset-[color:var(--hero-bg)] sm:px-6 sm:text-base lg:flex-none lg:min-w-[13rem] lg:px-10"
                  >
                    <PhoneIcon className="h-5 w-5 shrink-0" />
                    Ring
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setBookingModalPrefill("");
                      setBookingModalKey((k) => k + 1);
                      setBookingHelpModalOpen(true);
                    }}
                    className="flex min-h-12 min-w-0 flex-1 items-center justify-center gap-2 rounded-full border-2 border-[color:var(--accent-ink)]/35 bg-[color:var(--canvas)] px-3 text-sm font-semibold text-[color:var(--accent-ink)] shadow-sm sm:px-6 sm:text-base lg:min-w-0 lg:flex-1"
                  >
                    <CalendarIcon className="h-5 w-5 shrink-0" />
                    Bestill tid
                  </button>
                </div>
              </div>
              <div className="hidden lg:block lg:pl-2">
                <Image
                  src="/varebil.png"
                  alt="Varebil for transporttjenester"
                  width={620}
                  height={390}
                  priority
                  className="h-auto w-full object-contain drop-shadow-[0_12px_28px_rgba(20,20,19,0.12)]"
                />
              </div>
            </div>
          </div>
        </section>

        <section
          id="forside-omtaler"
          className="border-b border-[color:var(--edge)] bg-[color:var(--canvas)] px-4 py-10 sm:px-6 sm:py-12 lg:py-14"
          aria-labelledby="forside-omtaler-heading"
        >
          <div className="mx-auto max-w-3xl lg:max-w-5xl">
            <div className="lg:grid lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] lg:items-start lg:gap-x-12 lg:gap-y-6">
              <div className="text-center lg:text-left">
                <h2
                  id="forside-omtaler-heading"
                  className="text-center text-2xl font-bold tracking-tight text-[color:var(--ink)] sm:text-2xl lg:text-left lg:text-3xl"
                >
                  Våre omtaler
                </h2>
                <div className="mt-2 text-center text-sm text-muted-foreground lg:mt-3">
                  <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 lg:justify-start">
                    <span className="text-lg leading-none tracking-tight text-[color:var(--accent)]" aria-hidden>
                      ★★★★★
                    </span>
                    <span className="font-semibold text-[color:var(--ink)]">4,9</span>
                    <span className="select-none text-[color:var(--edge-strong)]" aria-hidden>
                      |
                    </span>
                    <span>87 omtaler</span>
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-4 lg:mt-0 lg:min-w-0 lg:space-y-5">
                <div className="flex items-center gap-2 sm:gap-3">
                  <button
                    type="button"
                    onClick={showPreviousHeroReview}
                    className="hidden min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full border border-[color:var(--edge-strong)] bg-[color:var(--surface)] text-[color:var(--ink)] shadow-sm sm:inline-flex lg:min-h-12 lg:min-w-12"
                    aria-label="Forrige omtale"
                  >
                    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                      <path d="M15 18l-6-6 6-6" />
                    </svg>
                  </button>
                  <div
                    className="min-w-0 flex-1 overflow-hidden rounded-xl lg:rounded-2xl lg:shadow-[0_8px_30px_rgba(20,20,19,0.06)]"
                    onTouchStart={handleHeroReviewTouchStart}
                    onTouchEnd={handleHeroReviewTouchEnd}
                  >
                    <div
                      className="flex transition-transform duration-500 ease-out"
                      style={{ transform: `translateX(-${heroReviewIndex * 100}%)` }}
                      aria-live="polite"
                    >
                      {reviews.map((review) => (
                        <div key={`forside-${review.quote}`} className="w-full shrink-0 px-0.5 sm:px-0">
                          <GoogleReviewCard quote={review.quote} author={review.author} />
                        </div>
                      ))}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={showNextHeroReview}
                    className="hidden min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full border border-[color:var(--edge-strong)] bg-[color:var(--surface)] text-[color:var(--ink)] shadow-sm sm:inline-flex lg:min-h-12 lg:min-w-12"
                    aria-label="Neste omtale"
                  >
                    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </button>
                </div>
                <div className="flex justify-center gap-2">
                  {reviews.map((review, index) => (
                    <button
                      key={`forside-dot-${review.quote}`}
                      type="button"
                      onClick={() => setHeroReviewIndex(index)}
                      className={`h-2.5 rounded-full transition-all ${
                        heroReviewIndex === index
                          ? "w-8 bg-[color:var(--accent)]"
                          : "w-2.5 bg-[color:var(--edge-strong)]"
                      }`}
                      aria-label={`Vis omtale ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tjenester: kort med full info og bestill-knapp */}
        <section
          id="tjenester"
          className="border-y border-[color:var(--edge)] bg-[color:var(--surface)] px-4 py-12 sm:px-6 sm:py-14 lg:py-16"
        >
          <div className="mx-auto max-w-3xl lg:max-w-5xl">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-[1.875rem] lg:leading-snug">
              Tjenester
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground lg:mt-4 lg:text-[1.05rem] lg:leading-relaxed">
              Alle priser er veiledende timepriser. Trykk «Bestill tid» på den tjenesten du trenger — så
              avtaler vi i Google Kalender eller på telefon.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-3 lg:mt-8 lg:gap-5">
              {services.map((service) => (
                <article
                  key={service.id}
                  className="flex flex-col rounded-xl border border-[color:var(--edge-strong)] bg-[color:var(--canvas)] p-4 shadow-[0_1px_2px_rgba(0,0,0,0.05)] sm:p-4 lg:rounded-2xl lg:p-5 lg:shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
                >
                  <div className="flex items-center justify-between gap-2 sm:gap-3">
                    <h3 className="min-w-0 flex-1 text-lg font-semibold leading-snug text-[color:var(--ink)] sm:text-xl sm:leading-tight">
                      {service.title}{" "}
                      <span className="font-normal text-muted-foreground">· {service.hourlyPrice}</span>
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        setBookingModalPrefill(
                          `Tjeneste: ${service.title} (${service.hourlyPrice}).\n\nBeskriv når og hvor du trenger hjelp:\n`
                        );
                        setBookingModalKey((k) => k + 1);
                        setBookingHelpModalOpen(true);
                      }}
                      className="inline-flex min-h-9 shrink-0 items-center justify-center gap-1 rounded-full bg-[color:var(--hero-band)] px-2.5 py-2 text-xs font-semibold leading-tight text-[color:var(--accent-ink)] sm:min-h-10 sm:gap-1.5 sm:px-3 sm:py-2.5"
                      aria-label={`Bestill tid for ${service.title}`}
                    >
                      <CalendarIcon className="h-4 w-4 shrink-0" />
                      Bestill tid
                    </button>
                  </div>
                  <p className="mt-2 flex-1 text-xs leading-snug text-muted-foreground sm:text-sm sm:leading-relaxed">
                    {service.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <CalendarBooking />

        <section
          id="omrader"
          className="border-y border-[color:var(--edge)] bg-[color:var(--surface)] px-4 py-12 sm:px-6 sm:py-14 lg:py-16"
        >
          <div className="mx-auto max-w-3xl lg:max-w-5xl lg:grid lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-12">
            <div className="lg:pr-2">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-[1.875rem]">Områder vi dekker</h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground lg:mt-4 lg:text-[1.05rem]">
                Vi kjører i hele Oslo og Akershus, med base på Holmlia.
              </p>
            </div>
            <div className="relative mt-8 aspect-[4/3] w-full overflow-hidden rounded-lg border border-[color:var(--edge)] bg-[color:var(--wash)] shadow-none sm:mt-10 lg:mt-0 lg:rounded-2xl lg:shadow-[0_8px_32px_rgba(20,20,19,0.08)]">
              <iframe
                title="Kart over Holmlia og dekningsområde"
                src="https://www.google.com/maps?q=Holmlia,+Oslo&z=10&output=embed"
                className="absolute inset-0 h-full w-full"
                loading="lazy"
              />
              <div
                className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[55%] max-w-[14rem] -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-[color:var(--accent)]/80 bg-[color:var(--accent)]/10 sm:max-w-[16rem]"
                aria-hidden
              />
            </div>
          </div>
        </section>

        <section
          id="artikler"
          className="border-t border-[color:var(--edge)] bg-white px-4 py-14 sm:px-6 sm:py-16 lg:py-20"
        >
          <div className="mx-auto max-w-3xl lg:max-w-5xl">
            <div className="lg:max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Kunnskapsbank
              </p>
              <div className="mt-2 flex items-center justify-between gap-4">
                <h2 className="min-w-0 text-2xl font-bold tracking-tight text-[color:var(--ink)] sm:text-3xl lg:text-[1.875rem]">
                  Artikler
                </h2>
                <Link
                  href="/artikler"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[color:var(--edge-strong)] bg-[color:var(--canvas)] px-4 py-2 text-sm font-semibold text-[color:var(--ink)] shadow-sm transition-colors hover:border-[color:var(--accent)]/40 hover:bg-[color:var(--wash)] lg:px-5 lg:py-2.5"
                >
                  Se alle
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground lg:mt-4 lg:text-[1.05rem]">
                Råd om flytting, søppelhenting og transport i Oslo og Akershus — skrevet for deg som vil
                vite litt mer før du bestiller.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-6">
              {articleLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex min-h-full flex-col rounded-xl border border-[color:var(--edge-strong)] bg-[color:var(--canvas)] p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-[color:var(--accent)]/35 hover:shadow-md sm:p-6 lg:rounded-2xl lg:p-6 lg:shadow-[0_2px_10px_rgba(0,0,0,0.04)]"
                >
                  <span className="mt-2 text-lg font-semibold leading-snug text-[color:var(--ink)] transition-colors group-hover:text-[color:var(--accent-ink)]">
                    {item.title}
                  </span>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{item.blurb}</p>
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
        </section>
      </main>

      <BookingRequestModal
        key={bookingModalKey}
        open={bookingHelpModalOpen}
        onOpenChange={setBookingHelpModalOpen}
        bookingUrl={getGoogleCalendarBookingUrl()}
        phoneHref={`tel:${phone}`}
        email={email}
        initialDescription={bookingModalPrefill}
      />

      <SiteFooter />
    </div>
  );
}
