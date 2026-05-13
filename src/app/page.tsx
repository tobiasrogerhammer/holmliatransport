"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Home() {
  const phone = "+4740000000";
  const phoneLabel = "+47 40 00 00 00";
  const email = "post@holmliatransport.no";
  const services = [
    {
      id: "ikea-kjoring",
      title: "IKEA-kjoring",
      hourlyPrice: "799 kr/t",
      summary: "Vi henter varer fra IKEA og leverer trygt hjem til deg.",
      details: [
        "Henting fra varehus og levering hjem",
        "Bærehjelp opp i etasje ved behov",
        "Passer for små og mellomstore leveranser",
      ],
    },
    {
      id: "soppelhenting",
      title: "Soppelhenting",
      hourlyPrice: "849 kr/t",
      summary: "Rask bortkjøring av avfall, møbler og annet du vil bli kvitt.",
      details: [
        "Henting hjemme hos deg til avtalt tid",
        "Passer for rydding, oppussing og flytting",
        "Vi håndterer tung bæring for deg",
      ],
    },
    {
      id: "flyttehjelp",
      title: "Flyttehjelp",
      hourlyPrice: "899 kr/t",
      summary: "Effektiv flyttehjelp for privat og bedrift i Oslo og Akershus.",
      details: [
        "Bæring, lasting og lossing",
        "Hjelp med planlegging av flyttedag",
        "Tilgjengelig kvelder og helger etter avtale",
      ],
    },
    {
      id: "varetransport",
      title: "Varetransport",
      hourlyPrice: "849 kr/t",
      summary: "Fleksibel varetransport for butikker, kontor og privatkunder.",
      details: [
        "Lokale leveranser i Oslo og Akershus",
        "Levering samme dag etter kapasitet",
        "Trygg håndtering av varer under transport",
      ],
    },
  ];
  const reviews = [
    {
      quote: "Presise og hyggelige fra start til slutt.",
      author: "Kunde fra Holmlia",
    },
    {
      quote: "Alt gikk pa tid, og kommunikasjonen var veldig god.",
      author: "Kunde fra Bjorndal",
    },
    {
      quote: "Anbefales for flytting. Effektivt og profesjonelt team.",
      author: "Kunde fra Nordstrand",
    },
    {
      quote: "God pris og rask respons, akkurat det vi trengte.",
      author: "Kunde fra Mortensrud",
    },
  ];
  const [currentReview, setCurrentReview] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>(
    services[0]?.id ?? null
  );
  const navLinks = [
    { id: "tjenester", label: "Tjenester", href: "#tjenester" },
    { id: "anmeldelser", label: "Omtaler", href: "#anmeldelser" },
    { id: "omrader", label: "Områder", href: "#omrader" },
    { id: "kontakt", label: "Kontakt", href: "#kontakt" },
    { id: "artikler", label: "Artikler", href: "/artikler" },
  ];

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviews.length);
    }, 4500);

    return () => window.clearInterval(interval);
  }, [reviews.length]);

  const showPreviousReview = () => {
    setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const showNextReview = () => {
    setCurrentReview((prev) => (prev + 1) % reviews.length);
  };

  const handleReviewTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    setTouchStartX(event.touches[0]?.clientX ?? null);
  };

  const handleReviewTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX === null) return;

    const touchEndX = event.changedTouches[0]?.clientX ?? touchStartX;
    const swipeDistance = touchEndX - touchStartX;
    const minimumSwipeDistance = 40;

    if (swipeDistance <= -minimumSwipeDistance) {
      showNextReview();
    } else if (swipeDistance >= minimumSwipeDistance) {
      showPreviousReview();
    }

    setTouchStartX(null);
  };

  const toggleService = (serviceId: string) => {
    setExpandedServiceId((prev) => (prev === serviceId ? null : serviceId));
  };

  const handleMenuNavigation =
    (targetId: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      setIsMenuOpen(false);

      window.requestAnimationFrame(() => {
        const section = document.getElementById(targetId);
        if (!section) return;

        const headerOffset = 88;
        const top = section.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top, behavior: "smooth" });
      });
    };

  return (
    <div className="bg-[#F7F6F3] text-[#1C1C1E]">
      <header className="sticky top-0 z-30 border-b border-[#d8d4cd] bg-[#F7F6F3]/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#top" className="text-lg font-semibold">
            Holmlia Transport
          </a>
          <nav className="hidden items-center gap-6 text-sm font-medium lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={
                  link.href.startsWith("#")
                    ? handleMenuNavigation(link.id)
                    : undefined
                }
                className="transition-colors hover:text-[#4b4b4f]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={`tel:${phone}`}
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
              <a href="#tjenester" onClick={handleMenuNavigation("tjenester")} className="rounded-lg px-2 py-2 hover:bg-[#ece9e2]">
                Tjenester
              </a>
              <a href="#anmeldelser" onClick={handleMenuNavigation("anmeldelser")} className="rounded-lg px-2 py-2 hover:bg-[#ece9e2]">
                Våre omtaler
              </a>
              <a href="#omrader" onClick={handleMenuNavigation("omrader")} className="rounded-lg px-2 py-2 hover:bg-[#ece9e2]">
                Områder
              </a>
              <a href="#kontakt" onClick={handleMenuNavigation("kontakt")} className="rounded-lg px-2 py-2 hover:bg-[#ece9e2]">
                Kontakt
              </a>
              <a
                href="/artikler"
                onClick={() => setIsMenuOpen(false)}
                className="rounded-lg px-2 py-2 hover:bg-[#ece9e2]"
              >
                Artikler
              </a>
            </nav>
            <div className="mt-2 border-t border-[#d8d4cd] pt-2">
              <a
                href={`tel:${phone}`}
                onClick={() => setIsMenuOpen(false)}
                className="inline-flex w-fit rounded-full bg-[#1C1C1E] px-4 py-2 text-sm font-semibold text-white"
              >
                Ring oss
              </a>
            </div>
          </div>
        )}
      </header>

      <main id="top" className="mx-auto w-full max-w-6xl px-4 pb-20 sm:px-6 sm:pb-24 lg:pt-8">
        <div className="-mx-4 bg-[#e6a540] px-4 py-5 sm:mx-0 sm:rounded-[1.25rem] sm:p-3">
          <section className="rounded-2xl bg-[#fffdf9] p-5 shadow-sm ring-1 ring-[#d8d4cd] sm:p-8 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-8">
            <div>
              <h1 className="hyphens-auto text-pretty [word-break:break-word] text-2xl font-bold leading-tight tracking-tight sm:text-4xl">
                Trygg og rask transport for privatpersoner og bedrifter på Holmlia,
                Oslo.
              </h1>
              <p className="mt-3 text-base leading-7 text-[#4b4b4f] sm:text-lg">
                Vi hjelper deg med flytting, IKEA-kjøring, søppelhenting og
                varetransport, vi har faste priser og rask respons.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <a
                  href={`tel:${phone}`}
                  className="inline-flex items-center justify-center rounded-xl bg-[#1C1C1E] px-5 py-3 text-base font-semibold text-white"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="mr-2 h-5 w-5"
                    fill="currentColor"
                  >
                    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1-.24c1.1.37 2.28.56 3.49.56a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.85 21 3 13.15 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.21.19 2.39.56 3.49a1 1 0 0 1-.24 1z" />
                  </svg>
                  Ring oss
                </a>
              </div>
              <div className="mt-4 text-center lg:text-left">
                <p className="text-yellow-400" aria-hidden>
                  ★★★★★
                </p>
                <p className="mt-1 flex items-center justify-center gap-2 text-sm font-medium text-[#4b4b4f] sm:text-base lg:justify-start">
                  <span className="font-semibold text-[#1C1C1E]">4.9 Stjerner</span>
                  <span aria-hidden>|</span>
                  <span>87 anmeldelser</span>
                </p>
              </div>
            </div>
            <div className="mt-6 hidden lg:flex lg:justify-end">
              <Image
                src="/varebil.png"
                alt="Varebil for transporttjenester"
                width={620}
                height={390}
                priority
                className="h-auto w-full max-w-136 object-contain"
              />
            </div>
          </section>
        </div>

        <section id="tjenester" className="mt-6 rounded-2xl bg-[#fffdf9] p-5 shadow-sm ring-1 ring-[#d8d4cd] sm:p-8">
          <h2 className="text-2xl font-bold">Tjenester</h2>
          <p className="mt-2 text-base leading-7 text-[#4b4b4f]">
            Skreddersydd transport for hverdagsbehov i Oslo og Akershus.
          </p>
          <div className="mt-4 grid gap-3 lg:grid-cols-2">
            {services.map((service) => (
              <article
                key={service.id}
                className="rounded-xl border border-[#d8d4cd] bg-[#F7F6F3] p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold">
                      {service.title} - {service.hourlyPrice}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-[#4b4b4f]">
                      {service.summary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleService(service.id)}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1C1C1E] text-lg font-semibold text-white lg:hidden"
                    aria-expanded={expandedServiceId === service.id}
                    aria-controls={`${service.id}-details`}
                    aria-label={
                      expandedServiceId === service.id
                        ? `Skjul mer informasjon om ${service.title}`
                        : `Vis mer informasjon om ${service.title}`
                    }
                  >
                    {expandedServiceId === service.id ? "-" : "+"}
                  </button>
                </div>

                {expandedServiceId === service.id && (
                  <div
                    id={`${service.id}-details`}
                    className="mt-3 border-t border-[#d8d4cd] pt-3 lg:hidden"
                  >
                    <ul className="space-y-1.5 text-sm leading-6 text-[#4b4b4f]">
                      {service.details.map((detail) => (
                        <li key={detail}>- {detail}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="mt-3 hidden border-t border-[#d8d4cd] pt-3 lg:block">
                  <ul className="space-y-1.5 text-sm leading-6 text-[#4b4b4f]">
                    {service.details.map((detail) => (
                      <li key={`${service.id}-${detail}`}>- {detail}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="anmeldelser"
          className="mt-6 -mx-4 border-y border-[#d8d4cd] bg-[#fffdf9] p-5 sm:mx-0 sm:rounded-2xl sm:p-8 sm:shadow-sm sm:ring-1 sm:ring-[#d8d4cd]"
        >
          <div className="lg:grid lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-8">
            <div>
              <h2 className="text-2xl font-bold">Våre omtaler</h2>
              <p className="mt-2 text-base leading-7 text-[#4b4b4f]">
                Les hva andre sier om oss og vår service
              </p>
              <a
                href="https://www.google.com/maps"
                target="_blank"
                rel="noreferrer"
                className="mt-4 hidden rounded-lg text-sm font-semibold text-[#e6a540] underline decoration-2 underline-offset-4 lg:inline-flex"
              >
                Se alle anmeldelser pa Google
              </a>
            </div>
            <div className="mt-4 lg:mt-0">
              <div
                className="overflow-hidden rounded-xl border border-[#d8d4cd] bg-[#F7F6F3]"
                onTouchStart={handleReviewTouchStart}
                onTouchEnd={handleReviewTouchEnd}
              >
                <div
                  className="flex transition-transform duration-500 ease-out"
                  style={{ transform: `translateX(-${currentReview * 100}%)` }}
                >
                  {reviews.map((review) => (
                    <article key={review.quote} className="w-full shrink-0 p-5 sm:p-6">
                      <p className="text-lg text-yellow-400" aria-hidden>
                        ★★★★★
                      </p>
                      <p className="mt-2 text-base font-semibold leading-7">
                        &quot;{review.quote}&quot;
                      </p>
                      <p className="mt-2 text-sm text-[#4b4b4f]">- {review.author}</p>
                    </article>
                  ))}
                </div>
              </div>
              <div className="mt-3 flex items-center justify-center gap-2">
                {reviews.map((review, index) => (
                  <button
                    key={review.quote}
                    type="button"
                    onClick={() => setCurrentReview(index)}
                    className={`h-2.5 rounded-full transition-all ${
                      currentReview === index ? "w-6 bg-[#e6a540]" : "w-2.5 bg-[#d8d4cd]"
                    }`}
                    aria-label={`Vis anmeldelse ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
          <a
            href="https://www.google.com/maps"
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex rounded-lg text-sm font-semibold text-[#e6a540] underline decoration-2 underline-offset-4 lg:hidden"
          >
            Se alle anmeldelser pa Google
          </a>
        </section>

        <section id="omrader" className="mt-6 rounded-2xl bg-[#fffdf9] p-5 shadow-sm ring-1 ring-[#d8d4cd] sm:p-8">
          <div className="lg:grid lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-8">
            <div>
              <h2 className="text-2xl font-bold">Omrader vi dekker</h2>
              <p className="mt-2 text-base leading-7 text-[#4b4b4f]">
                Vi kjorer i hele Oslo og Akershus - og holder til pa Holmlia.
              </p>
            </div>
            <div className="relative mt-4 overflow-hidden rounded-xl border border-[#d8d4cd] lg:mt-0">
              <iframe
                title="Kart over Holmlia og dekningsomrade"
                src="https://www.google.com/maps?q=Holmlia,+Oslo&z=10&output=embed"
                className="h-64 w-full sm:h-80"
                loading="lazy"
              />
              <div className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-[#e6a540]/70 bg-[#e6a540]/15 sm:h-56 sm:w-56" />
            </div>
          </div>
        </section>

        <section id="kontakt" className="mt-6 rounded-2xl bg-[#fffdf9] p-5 shadow-sm ring-1 ring-[#d8d4cd] sm:p-8">
          <div className="lg:grid lg:grid-cols-[0.8fr_1.2fr] lg:gap-8">
            <div>
              <h2 className="text-2xl font-bold">Kontakt oss</h2>
              <p className="mt-2 text-base leading-7 text-[#4b4b4f]">
                Send en kort melding, sa tar vi kontakt raskt.
              </p>
              <p className="mt-4 hidden text-sm text-[#4b4b4f] lg:block">
                Eller ring oss direkte pa{" "}
                <a href={`tel:${phone}`} className="font-semibold underline">
                  {phoneLabel}
                </a>
                .
              </p>
            </div>
            <form className="mt-4 grid gap-3 lg:mt-0">
              <label className="grid gap-1">
                <span className="text-sm font-medium">Navn</span>
                <input
                  type="text"
                  name="name"
                  className="rounded-lg border border-[#c9c4bc] px-3 py-3 text-base"
                  placeholder="Ditt navn"
                />
              </label>
              <label className="grid gap-1">
                <span className="text-sm font-medium">Telefon</span>
                <input
                  type="tel"
                  name="phone"
                  className="rounded-lg border border-[#c9c4bc] px-3 py-3 text-base"
                  placeholder="+47"
                />
              </label>
              <label className="grid gap-1">
                <span className="text-sm font-medium">Hva trenger du hjelp med?</span>
                <textarea
                  name="message"
                  rows={4}
                  className="rounded-lg border border-[#c9c4bc] px-3 py-3 text-base"
                  placeholder="Kort beskrivelse av oppdraget"
                />
              </label>
              <button
                type="submit"
                className="mt-1 inline-flex items-center justify-center rounded-xl bg-[#1C1C1E] px-5 py-3 text-base font-semibold text-white"
              >
                Send foresporsel
              </button>
            </form>
            <p className="mt-4 text-sm text-[#4b4b4f] lg:hidden">
              Eller ring oss direkte pa{" "}
              <a href={`tel:${phone}`} className="font-semibold underline">
                {phoneLabel}
              </a>
              .
            </p>
          </div>
        </section>

        <section id="artikler" className="mt-6 rounded-2xl bg-[#fffdf9] p-5 shadow-sm ring-1 ring-[#d8d4cd] sm:p-8">
          <h2 className="text-2xl font-bold">Våre artikler</h2>
          <p className="mt-2 text-base leading-7 text-[#4b4b4f]">
              I våre artikler deler vi nyttige råd, og tips om flytting, søppelhenting, og transport i Oslo og Akershus. Målet er å gjøre det enklere for deg å planlegge oppdraget og velge riktig løsning.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <article className="rounded-xl bg-[#F7F6F3] p-4">
              <h3 className="font-semibold">Flyttehjelp i Holmlia</h3>
              <a
                href="/artikler/flyttehjelp-holmlia"
                className="mt-1 inline-flex text-sm font-semibold text-[#1C1C1E] underline decoration-2 underline-offset-4"
              >
                Les artikkel
              </a>
            </article>
            <article className="rounded-xl bg-[#F7F6F3] p-4">
              <h3 className="font-semibold">IKEA-kjøring i Oslo</h3>
              <a
                href="/artikler/ikea-kjoring-oslo"
                className="mt-1 inline-flex text-sm font-semibold text-[#1C1C1E] underline decoration-2 underline-offset-4"
              >
                Les artikkel
              </a>
            </article>
            <article className="rounded-xl bg-[#F7F6F3] p-4">
              <h3 className="font-semibold">Søppelhenting i Akershus</h3>
              <a
                href="/artikler/soppelhenting-akershus"
                className="mt-1 inline-flex text-sm font-semibold text-[#1C1C1E] underline decoration-2 underline-offset-4"
              >
                Les artikkel
              </a>
            </article>
          </div>
          <a
            href="/artikler"
            className="mt-4 inline-flex rounded-lg text-sm font-semibold text-[#e6a540] underline decoration-2 underline-offset-4"
          >
            Gå til artikkelsiden
          </a>
        </section>
      </main>

      <footer className="border-t border-[#d8d4cd] bg-[#fffdf9]">
        <div className="mx-auto grid w-full max-w-5xl gap-3 px-4 py-6 text-sm sm:grid-cols-2 sm:px-6">
          <div>
            <p className="font-semibold">Holmlia Transport</p>
            <p>Holmlia, Oslo</p>
            <a href={`tel:${phone}`} className="block underline">
              {phoneLabel}
            </a>
            <a href={`mailto:${email}`} className="block underline">
              {email}
            </a>
          </div>
          <div className="sm:text-right">
            <a href="#tjenester" className="block underline">
              Tjenester
            </a>
            <a href="#anmeldelser" className="block underline">
              Google-anmeldelser
            </a>
            <a href="#artikler" className="block underline">
              Artikler
            </a>
            <a href="#kontakt" className="block underline">
              Kontakt
            </a>
            <a href="https://www.instagram.com" className="block underline">
              Instagram
            </a>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#d8d4cd] bg-[#fffdf9] p-3 sm:hidden">
        <a
          href={`tel:${phone}`}
          className="block rounded-xl bg-[#e6a540] px-4 py-3 text-center text-base font-semibold text-white"
        >
          Ring na: {phoneLabel}
        </a>
      </div>
    </div>
  );
}
