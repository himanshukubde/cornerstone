// Shared by the /apply assessment and POST /api/applications so both validate identically.
import { actDomainDataset } from "@/data/assessment-dataset";

export const EXPERIENCE_OPTIONS = ["Student / No experience", "0-1 year", "1-3 years", "3-6 years", "6+ years"] as const;
export const STATUS_OPTIONS = ["Currently employed", "Actively job seeking", "Student / Recent grad", "Career switching"] as const;
export const WORK_AUTH_OPTIONS = ["OPT", "EAD", "CPT", "Green Card", "H-1B", "US Citizen"] as const;
export const WORK_AUTH_OTHER = "Other";
export const EDUCATION_OPTIONS = ["High School / Diploma", "Bachelor's degree", "Master's degree", "PhD / Doctorate"] as const;

export const MIN_SKILLS = 5;
export const MAX_SKILLS = 40;

export interface Contact {
  name: string;
  email: string;
  phone: string;
}

export interface AssessmentAnswers {
  experience: string;
  status: string;
  workAuthorization: string;
  education: string;
  skills: string[];
  matchedDomain: string;
  matchPercent: number;
}

const EMAIL_RE = /^[a-zA-Z0-9._%+-]{2,}@[a-zA-Z0-9.-]{2,}\.[a-zA-Z]{2,}$/;
const isStr = (v: unknown, min = 1, max = 200): v is string =>
  typeof v === "string" && v.trim().length >= min && v.trim().length <= max;
const phoneDigits = (v: string) => v.replace(/\D/g, "");

export function validateContact(c: Partial<Contact> | null | undefined): Record<string, string> {
  const e: Record<string, string> = {};
  if (!c || typeof c !== "object") return { form: "Invalid submission." };
  if (!isStr(c.name, 2, 100)) e.name = "Please enter your full name.";
  if (!isStr(c.email, 5, 200) || !EMAIL_RE.test(c.email.trim())) e.email = "Please enter a valid email address, for example name@company.com.";
  const d = typeof c.phone === "string" ? phoneDigits(c.phone) : "";
  if (!isStr(c.phone, 1, 30) || d.length < 10 || d.length > 13) e.phone = "Please enter a valid phone number with 10 to 13 digits.";
  return e;
}

export function validateAnswers(a: Partial<AssessmentAnswers> | null | undefined): Record<string, string> {
  const e: Record<string, string> = {};
  if (!a || typeof a !== "object") return { form: "Invalid submission." };
  if (!EXPERIENCE_OPTIONS.includes(a.experience as never)) e.experience = "Please select an experience level.";
  if (!STATUS_OPTIONS.includes(a.status as never)) e.status = "Please select your current status.";
  if (![...WORK_AUTH_OPTIONS, WORK_AUTH_OTHER].includes(a.workAuthorization as never)) e.workAuthorization = "Please select your work authorization.";
  if (!EDUCATION_OPTIONS.includes(a.education as never)) e.education = "Please select your education level.";
  const s = a.skills;
  if (!Array.isArray(s) || s.some((x) => !isStr(x, 1, 60))) e.skills = "Skills are invalid.";
  else if (new Set(s.map((x) => x.trim().toLowerCase())).size < MIN_SKILLS) e.skills = `Select at least ${MIN_SKILLS} skills.`;
  else if (s.length > MAX_SKILLS) e.skills = `Select no more than ${MAX_SKILLS} skills.`;
  if (typeof a.matchedDomain !== "string" || !(a.matchedDomain in actDomainDataset)) e.matchedDomain = "Invalid domain.";
  if (typeof a.matchPercent !== "number" || !Number.isFinite(a.matchPercent) || a.matchPercent < 0 || a.matchPercent > 100) e.matchPercent = "Invalid match.";
  return e;
}
