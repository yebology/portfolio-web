import { experienceList } from "./list";

type Experience = (typeof experienceList)[number];

export interface GroupedExperience {
  company: string;
  country: string;
  roles: Experience[];
}

const MONTH_KEY_LENGTH = 3;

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
 */
const parseMonthYear = (value: string): number => {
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
 */
const getStartDate = (period: string): number => {
  const [start] = period.split(" - ");
  return parseMonthYear(start);
};

/**
 * "Present" sorts as the latest possible date so ongoing roles
 * always rank above completed ones with an earlier start date.
 */
const getEndDate = (period: string): number => {
  const [, end] = period.split(" - ");
  if (!end || end.trim() === "Present") return Infinity;
  return parseMonthYear(end);
};

const groupByCompany = (list: Experience[]): GroupedExperience[] => {
  const map = new Map<string, GroupedExperience>();

  for (const exp of list) {
    const key = exp.company;
    if (!map.has(key)) {
      map.set(key, { company: exp.company, country: exp.country, roles: [] });
    }
    map.get(key)!.roles.push(exp);
  }

  return Array.from(map.values());
};

const sortRolesByRecency = (roles: Experience[]): Experience[] =>
  [...roles].sort((a, b) => {
    const endDiff = getEndDate(b.period) - getEndDate(a.period);
    if (endDiff !== 0) return endDiff;
    return getStartDate(b.period) - getStartDate(a.period);
  });

const getGroupSortKey = (group: GroupedExperience): { end: number; start: number } => {
  const ends = group.roles.map((role) => getEndDate(role.period));
  const starts = group.roles.map((role) => getStartDate(role.period));
  return { end: Math.max(...ends), start: Math.max(...starts) };
};

/**
 * Groups experiences by company (LinkedIn-style) and sorts:
 * - Companies by the most recent end date across their roles (ongoing first),
 *   tie-broken by the most recent start date
 * - Roles within each company by recency (most recent first)
 */
export const groupAndSortExperience = (
  list: Experience[] = experienceList
): GroupedExperience[] => {
  const grouped = groupByCompany(list).map((group) => ({
    ...group,
    roles: sortRolesByRecency(group.roles),
  }));

  return grouped.sort((a, b) => {
    const keyA = getGroupSortKey(a);
    const keyB = getGroupSortKey(b);
    if (keyB.end !== keyA.end) return keyB.end - keyA.end;
    return keyB.start - keyA.start;
  });
};
