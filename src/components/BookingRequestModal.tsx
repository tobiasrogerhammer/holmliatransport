"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CalendarIcon } from "@/components/CalendarIcon";
import { PhoneIcon } from "@/components/PhoneIcon";

type BookingRequestModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  bookingUrl?: string;
  phoneHref: string;
  email: string;
  /** Fylles inn i beskrivelsesfeltet når modalen åpnes (ny nøkkel fra forelder anbefales). */
  initialDescription?: string;
};

const MIN_DESCRIPTION_LENGTH = 8;

export function BookingRequestModal({
  open,
  onOpenChange,
  bookingUrl,
  phoneHref,
  email,
  initialDescription = "",
}: BookingRequestModalProps) {
  const titleId = useId();
  const hintId = useId();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [description, setDescription] = useState(initialDescription);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onOpenChange(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!open) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    const id = window.requestAnimationFrame(() => {
      textareaRef.current?.focus();
    });
    return () => {
      window.cancelAnimationFrame(id);
      document.body.style.overflow = "";
    };
  }, [open]);

  const trimmed = description.trim();
  const descriptionOk = trimmed.length >= MIN_DESCRIPTION_LENGTH;

  const handleOpenCalendar = () => {
    if (!descriptionOk) {
      setError(`Beskriv oppdraget ditt (minst ${MIN_DESCRIPTION_LENGTH} tegn).`);
      return;
    }
    setError(null);
    if (!bookingUrl) return;

    void navigator.clipboard.writeText(trimmed).catch(() => {
      /* clipboard kan feile i enkelte nettlesere uten tillatelse */
    });
    window.open(bookingUrl, "_blank", "noopener,noreferrer");
    onOpenChange(false);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center p-4 sm:items-center">
      <button
        type="button"
        className="absolute inset-0 bg-black/50 backdrop-blur-[1px]"
        aria-label="Lukk bestilling"
        onClick={() => onOpenChange(false)}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={hintId}
        className="relative z-10 max-h-[min(90vh,40rem)] w-full max-w-lg overflow-y-auto rounded-2xl border border-[color:var(--edge-strong)] bg-[color:var(--canvas)] p-6 shadow-xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId} className="text-xl font-bold tracking-tight text-[color:var(--ink)] sm:text-2xl">
            Bestill tid
          </h2>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="inline-flex min-h-10 min-w-10 shrink-0 items-center justify-center rounded-full border border-[color:var(--edge-strong)] text-[color:var(--ink)]"
            aria-label="Lukk"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <p id={hintId} className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Beskriv hva slags oppdrag du trenger hjelp til. Når du går videre til Google Kalender kan du lime inn
          teksten i meldings- eller notatfeltet der det er mulig, slik at vi ser hva det gjelder.
        </p>

        <label className="mt-6 grid gap-2">
          <span className="text-sm font-semibold text-[color:var(--ink)]">Hva slags oppdrag? *</span>
          <textarea
            ref={textareaRef}
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              if (error) setError(null);
            }}
            rows={4}
            required
            className="min-h-28 w-full resize-y rounded-lg border border-[color:var(--edge-strong)] bg-[color:var(--surface)] px-3 py-3 text-base text-[color:var(--ink)] outline-none ring-[color:var(--accent)] focus:ring-2"
            placeholder="F.eks. flyttehjelp fra leilighet til hus, IKEA-henting av pakk, søppel fra garasje …"
            autoComplete="off"
          />
        </label>

        {error ? (
          <p className="mt-2 text-sm font-medium text-red-700" role="alert">
            {error}
          </p>
        ) : null}

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-[color:var(--edge-strong)] px-5 text-sm font-semibold text-[color:var(--ink)]"
          >
            Avbryt
          </button>
          {bookingUrl ? (
            <button
              type="button"
              onClick={handleOpenCalendar}
              disabled={!descriptionOk}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[color:var(--hero-band)] px-5 text-sm font-semibold text-[color:var(--accent-ink)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <CalendarIcon className="h-5 w-5 shrink-0" />
              Gå til tidvelger (Google)
            </button>
          ) : (
            <button
              type="button"
              disabled={!descriptionOk}
              onClick={() => {
                if (!descriptionOk) return;
                window.location.href = phoneHref;
              }}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[color:var(--ink)] px-5 text-sm font-semibold text-[color:var(--canvas)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <PhoneIcon className="h-5 w-5 shrink-0" />
              Ring
            </button>
          )}
        </div>

        {!bookingUrl ? (
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            Online tidvelger er ikke satt opp ennå. Fyll inn oppdraget over og ring oss, eller skriv til{" "}
            <a href={`mailto:${email}`} className="font-semibold text-[color:var(--ink)] underline">
              {email}
            </a>
            .
          </p>
        ) : (
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            Vi prøver å kopiere beskrivelsen til utklippstavlen når du åpner kalenderen — lim den inn (Ctrl+V / Cmd+V)
            der Google lar deg legge ved en melding.
          </p>
        )}
      </div>
    </div>
  );
}
