import { BookingCalendarPreview } from "@/components/BookingCalendarPreview";
import { getGoogleCalendarBookingUrl } from "@/config/site";

export function CalendarBooking() {
  const bookingUrl = getGoogleCalendarBookingUrl();

  return (
    <section
      id="bestill-tid"
      className="border-y border-[color:var(--edge)] bg-[color:var(--canvas)] px-4 py-12 sm:px-6 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-3xl lg:max-w-5xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Google Kalender
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-[color:var(--ink)] sm:text-3xl lg:max-w-xl lg:text-[1.875rem] lg:leading-snug">
          Etterspør tid som passer deg
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground lg:mt-4 lg:max-w-xl lg:text-[1.05rem]">
          Velg et ledig tidspunkt i vår offentlige kalender. Du får bekreftelse på e-post, og vi ser
          forespørselen direkte i Google Kalender.
        </p>

        <div className="mt-2 flex flex-col gap-4 lg:mt-6 lg:grid lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:items-start lg:gap-12">
          <div className="order-1 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:order-2 lg:flex-col lg:items-stretch">
            {bookingUrl ? (
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[color:var(--ink)] px-6 text-base font-semibold text-[color:var(--canvas)] transition-opacity active:opacity-90 lg:min-h-[3.25rem] lg:px-8"
              >
                <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden fill="currentColor">
                  <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20a2 2 0 002 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zM9 14H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2zm-8 4H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2z" />
                </svg>
                Åpne tidvelger
              </a>
            ) : null}
            <p className="text-sm text-muted-foreground sm:max-w-xs">
              {bookingUrl ? "Åpner i ny fane. Krever ikke innlogging for å se ledige tider." : null}
            </p>
          </div>

          <div className="order-2 lg:order-1">
            <BookingCalendarPreview />
          </div>
        </div>
      </div>
    </section>
  );
}
