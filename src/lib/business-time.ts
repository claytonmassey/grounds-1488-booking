/** Studio local timezone for “today” / open-hours checks. */
export const BUSINESS_TIMEZONE =
  process.env.BUSINESS_TIMEZONE?.trim() || "America/Los_Angeles";

/** Calendar date YYYY-MM-DD in the business timezone. */
export function businessToday(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: BUSINESS_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** Current hour 0–23 in the business timezone. */
export function businessCurrentHour(now = new Date()) {
  const hour = Number(
    new Intl.DateTimeFormat("en-US", {
      timeZone: BUSINESS_TIMEZONE,
      hour: "numeric",
      hour12: false,
    }).format(now),
  );
  // Some engines emit "24" for midnight.
  return hour === 24 ? 0 : hour;
}
