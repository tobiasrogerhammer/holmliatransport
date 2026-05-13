export const siteConfig = {
  name: "Holmlia Transport",
  phone: "+4740000000",
  phoneDisplay: "+47 40 00 00 00",
  email: "post@holmliatransport.no",
  locationLine: "Holmlia, Oslo",
} as const;

/** Public booking page from Google Kalender (avtaleplanlegging / calendar.app.google/...). */
export function getGoogleCalendarBookingUrl(): string | undefined {
  const url = process.env.NEXT_PUBLIC_GOOGLE_CALENDAR_BOOKING_URL;
  return url && url.trim().length > 0 ? url.trim() : undefined;
}
