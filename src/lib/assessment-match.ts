import { actDomainDataset } from "@/data/assessment-dataset";

/** Exact match always counts; typed-in skills also match partially (substring, 3+ chars). */
export function skillInStack(skill: string, stack: readonly string[]): boolean {
  const s = String(skill).toLowerCase().trim();
  if (!s) return false;
  return stack.some((item) => {
    const t = String(item).toLowerCase();
    if (t === s) return true;
    return s.length >= 3 && (t.includes(s) || s.includes(t));
  });
}

const parseRoles = (str: string) => parseInt(str.replace(/[^0-9]/g, ""), 10) || 0;

/** Picks the domain with the most overlapping skills; ties go to the domain with more open roles. */
export function matchDomain(skills: string[]): { domain: string; percent: number } {
  let best = "";
  let max = -1;
  for (const domain of Object.keys(actDomainDataset)) {
    const stack = actDomainDataset[domain].core_tech_stack;
    const overlap = skills.filter((s) => skillInStack(s, stack)).length;
    if (overlap > max) {
      max = overlap;
      best = domain;
    } else if (overlap === max && parseRoles(actDomainDataset[domain].open_roles) > parseRoles(actDomainDataset[best].open_roles)) {
      best = domain;
    }
  }
  if (!best) best = "AI/ML";

  const stack = actDomainDataset[best].core_tech_stack;
  const overlap = skills.filter((s) => skillInStack(s, stack)).length;
  const raw = Math.round((overlap / Math.max(1, skills.length)) * 100);
  // Same display clamp as the original assessment: never below 68% or above 96%.
  return { domain: best, percent: Math.max(68, Math.min(96, raw)) };
}

export function allSkills(): string[] {
  return [...new Set(Object.values(actDomainDataset).flatMap((d) => d.core_tech_stack))].sort();
}
