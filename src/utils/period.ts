/**
 * Helpers for experience period strings such as "Mar 2026 - Sept 2026" or
 * "Apr 2026 - Present": parsing to timestamps and formatting tenure.
 */

const MONTH_KEY_LENGTH = 3;
const MONTHS_PER_YEAR = 12;
const PERIOD_SEPARATOR = " - ";
const PRESENT_LABEL = "Present";

const MONTH_INDEX: Record<string, number> = {
  Jan: 0,
  Feb: 1,
  Mar: 2,
  Apr: 3,
  May: 4,
  Jun: 5,
  Jul: 6,
  Aug: 7,
  Sep: 8,
  Oct: 9,
  Nov: 10,
  Dec: 11,
};

/**
 * Parses a "MMM YYYY" string into a comparable timestamp.
 * Month names are normalized to their 3-letter form so variants like
 * "Sept" or "September" resolve to the same index as "Sep".
 * Falls back to 0 (epoch) if the string cannot be parsed.
 *
 * @param value - A month and year such as "Sept 2026".
 * @returns The timestamp of the first day of that month, or 0 if invalid.
 */
export const parseMonthYear = (value: string): number => {
  const trimmed = value.trim();
  const [monthStr, yearStr] = trimmed.split(" ");
  const month = MONTH_INDEX[monthStr?.slice(0, MONTH_KEY_LENGTH) ?? ""];
  const year = Number(yearStr);
  if (month === undefined || Number.isNaN(year)) return 0;
  return new Date(year, month, 1).getTime();
};

/**
 * Extracts the start date timestamp from a "MMM YYYY - MMM YYYY" or
 * "MMM YYYY - Present" period string.
 *
 * @param period - The period string of a role.
 * @returns The start timestamp, or 0 if it cannot be parsed.
 */
export const getStartDate = (period: string): number => {
  const [start] = period.split(PERIOD_SEPARATOR);
  return parseMonthYear(start);
};

/**
 * "Present" sorts as the latest possible date so ongoing roles
 * always rank above completed ones with an earlier start date.
 *
 * @param period - The period string of a role.
 * @returns The end timestamp, or Infinity for ongoing roles.
 */
export const getEndDate = (period: string): number => {
  const [, end] = period.split(PERIOD_SEPARATOR);
  if (!end || end.trim() === PRESENT_LABEL) return Infinity;
  return parseMonthYear(end);
};

/**
 * Formats a month count as a short label, e.g. 15 -> "1 yr 3 mos".
 *
 * @param totalMonths - Number of months, at least 1.
 * @returns A label such as "10 mos", "1 yr" or "2 yrs 1 mo".
 */
const formatMonths = (totalMonths: number): string => {
  const years = Math.floor(totalMonths / MONTHS_PER_YEAR);
  const months = totalMonths % MONTHS_PER_YEAR;
  const parts: string[] = [];
  if (years > 0) parts.push(`${years} ${years === 1 ? "yr" : "yrs"}`);
  if (months > 0) parts.push(`${months} ${months === 1 ? "mo" : "mos"}`);
  return parts.join(" ");
};

/**
 * Computes the total tenure across a set of role periods, from the earliest
 * start month to the latest end month (both inclusive, LinkedIn style).
 * Ongoing ("Present") roles end at the current month. Dates that are in the
 * future are counted as written.
 *
 * @param periods - Period strings of the roles at one company.
 * @param now - The reference date for "Present" roles.
 * @returns A label such as "1 yr 3 mos", or an empty string if no period parses.
 */
export const formatTenure = (periods: string[], now: Date = new Date()): string => {
  const starts = periods.map(getStartDate).filter((start) => start > 0);
  if (starts.length === 0) return "";

  const earliestStart = new Date(Math.min(...starts));
  const ends = periods.map((period) => {
    const end = getEndDate(period);
    return Number.isFinite(end) ? end : new Date(now.getFullYear(), now.getMonth(), 1).getTime();
  });
  const latestEnd = new Date(Math.max(...ends));

  const totalMonths =
    (latestEnd.getFullYear() - earliestStart.getFullYear()) * MONTHS_PER_YEAR +
    (latestEnd.getMonth() - earliestStart.getMonth()) +
    1;

  return totalMonths >= 1 ? formatMonths(totalMonths) : "";
};
