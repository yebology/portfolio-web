import { experienceList } from "./list";
import { getEndDate, getStartDate } from "./period";

type Experience = (typeof experienceList)[number];

export interface GroupedExperience {
  company: string;
  country: string;
  roles: Experience[];
}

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
