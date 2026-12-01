// URL slugs for career domains and roles, e.g. "AI/ML" -> "ai-ml",
// "Database Administrator (DBA)" -> "database-administrator-dba".
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function rolePath(domain: string, jobTitle: string): string {
  return `/roles/${slugify(domain)}/${slugify(jobTitle)}`;
}
