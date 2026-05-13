"use client";

import * as React from "react";
import { nb } from "date-fns/locale";

import { Calendar } from "@/components/ui/calendar";

export function BookingCalendarPreview() {
  const [date, setDate] = React.useState<Date | undefined>(() => new Date());

  return (
    <div className="w-full max-w-md rounded-xl border border-[color:var(--hero-band)]/35 bg-[color:var(--hero-bg)] p-3 sm:p-4 lg:max-w-none lg:p-5">
      <div className="mb-2 flex items-baseline justify-between gap-2">
        <p className="text-xs font-medium text-[color:var(--accent-ink)]/75">Forhåndsvisning</p>
      </div>
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        locale={nb}
        weekStartsOn={1}
        captionLayout="label"
        className="w-full max-w-none rounded-lg border border-[color:var(--edge-strong)] bg-white p-2 shadow-[0_1px_3px_rgba(0,0,0,0.06)] [--cell-size:--spacing(8)] sm:p-3 lg:[--cell-size:--spacing(9)]"
      />
      <p className="mt-3 text-xs leading-relaxed text-[color:var(--accent-ink)]/80">
        Midlertidig kalender (shadcn / react-day-picker). Når booking er aktivert, velger du ekte tidspunkt
        via «Åpne tidvelger» — da åpnes Google Kalender i ny fane.
      </p>
    </div>
  );
}
