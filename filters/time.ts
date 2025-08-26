import { Temporal, Intl, toTemporalInstant } from "@js-temporal/polyfill";

declare global {
  interface Date {
    toTemporalInstant: () => Temporal.Instant;
  }
}

Date.prototype.toTemporalInstant = toTemporalInstant;

export function formatDate(date: Temporal.ZonedDateTime) {
  return date.toLocaleString(undefined, {
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  });
}

export function formatStringDate(dateString: string) {
  return formatDate(Temporal.ZonedDateTime.from(dateString));
}

function dateToZoned(_value: Date | number, tz: string | null = null) {
  if (!_value) return null;

  const legacyDate = new Date(_value);

  const instant = legacyDate.toTemporalInstant();

  const zoned = instant.toZonedDateTimeISO(tz ?? Temporal.Now.timeZoneId());

  return zoned;
}

export function tz(
  _value: Date | number,
  _tz: string | null = null,
  _format?: Intl.DateTimeFormatOptions,
) {
  if (_value == null) return _value;
  if (_value == undefined) return _value;
  if (_value === 0) return "-";

  const zoned = dateToZoned(_value, _tz);
  if (zoned == null) return "-";

  return zoned.toLocaleString(undefined, _format);
}

export function startOfToday() {
  const now = Temporal.Now.plainDateTimeISO();
  return now.withPlainTime("00:00");
}

export function startOfTodayMs() {
  return Temporal.Instant.from(startOfToday().toString()).epochMilliseconds;
}

export function startOfMonth() {
  const now = Temporal.Now.plainDateTimeISO();
  return now.with({ day: 1, hour: 0, minute: 0, second: 0, millisecond: 0 });
}

export function startOfMonthMs() {
  return Temporal.Instant.from(startOfMonth().toString()).epochMilliseconds;
}

export function startOfWeek() {
  const now = startOfToday();

  return now.subtract({ days: now.dayOfWeek - 1 });
}

export function startOfWeekMs() {
  return Temporal.Instant.from(startOfWeek().toString()).epochMilliseconds;
}

console.log(startOfWeek().toJSON());
