// Shared by the /apply page and POST /api/applications so both validate identically.

export const EXPERIENCE_OPTIONS = ["Student / No experience", "0–1 year", "1–3 years", "3–6 years", "6+ years"] as const;
export const STATUS_OPTIONS = ["Currently employed", "Actively job seeking", "Student / Recent grad", "Career switching"] as const;
export const WORK_AUTH_OPTIONS = ["OPT", "EAD", "CPT", "Green Card", "H-1B", "US Citizen"] as const;
export const WORK_AUTH_OTHER = "Other / Not sure";
export const EDUCATION_OPTIONS = ["High School / Diploma", "Bachelor's degree", "Master's degree", "PhD / Doctorate"] as const;

export const SKILL_SUGGESTIONS = [
  "Python", "Python (Django)", "Python (FastAPI)", "SQL", "Machine Learning", "Data Analysis", "Data Wrangling",
  "TensorFlow", "React", "TypeScript", "JavaScript", "Node.js", "Java", "C#", ".NET", "AWS", "Azure", "Google Cloud",
  "Power BI", "Tableau", "Excel", "Financial Modeling", "Accounting", "Auditing", "Project Management", "Agile / Scrum",
  "Change Management", "Process Optimization", "Business Analysis", "Supply Chain", "Regulatory Compliance",
  "Risk Management", "Cybersecurity", "DevOps", "Recruiting", "Stakeholder Management",
] as const;

export const MIN_SKILLS = 5;
export const MAX_SKILLS = 10;
export const MAX_RESUME_BYTES = 3 * 1024 * 1024; // 3 MB
export const RESUME_MIME_TYPES: Record<string, string> = {
  "application/pdf": "pdf",
  "application/msword": "doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
};
export const RESUME_EXTENSIONS = ["pdf", "doc", "docx"];

export interface ApplicationPayload {
  /** Role being applied for (optional: set when arriving from the Jobs page) */
  job?: { id: string; title: string };
  experience: string;
  status: string;
  workAuthorization: string;
  education: { level: string; field: string; university: string; graduationYear: string; country: string };
  skills: string[];
  contact: { fullName: string; email: string; phone: string };
  resume: { fileName: string; mimeType: string; sizeBytes: number; contentBase64: string };
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const isStr = (v: unknown, min = 1, max = 200): v is string =>
  typeof v === "string" && v.trim().length >= min && v.trim().length <= max;

/** Returns a map of field -> message. Empty object means valid. */
export function validateApplication(p: Partial<ApplicationPayload> | null | undefined): Record<string, string> {
  const e: Record<string, string> = {};
  if (!p || typeof p !== "object") return { form: "Invalid submission." };

  if (p.job !== undefined && (!p.job || !isStr(p.job.id, 1, 100) || !isStr(p.job.title, 1, 200))) e.job = "Invalid job reference.";
  if (!EXPERIENCE_OPTIONS.includes(p.experience as never)) e.experience = "Please choose your years of experience.";
  if (!STATUS_OPTIONS.includes(p.status as never)) e.status = "Please choose your current status.";
  if (![...WORK_AUTH_OPTIONS, WORK_AUTH_OTHER].includes(p.workAuthorization as never)) e.workAuthorization = "Please choose your work authorization.";

  const ed = p.education;
  if (!ed || !EDUCATION_OPTIONS.includes(ed.level as never)) e.educationLevel = "Please choose your highest education.";
  if (!ed || !isStr(ed.field, 2)) e.educationField = "Field of study is required.";
  if (!ed || !isStr(ed.university, 2)) e.educationUniversity = "University is required.";
  if (!ed || !/^(19|20)\d{2}$/.test(String(ed.graduationYear ?? "").trim())) e.educationYear = "Enter a valid graduation year (e.g. 2024).";
  if (!ed || !isStr(ed.country, 2)) e.educationCountry = "Country is required.";

  const skills = p.skills;
  if (!Array.isArray(skills) || skills.some((s) => !isStr(s, 1, 60))) e.skills = "Skills are invalid.";
  else if (new Set(skills.map((s) => s.trim().toLowerCase())).size < MIN_SKILLS) e.skills = `Add at least ${MIN_SKILLS} skills.`;
  else if (skills.length > MAX_SKILLS) e.skills = `Add no more than ${MAX_SKILLS} skills.`;

  const c = p.contact;
  if (!c || !isStr(c.fullName, 2)) e.fullName = "Full name must be at least 2 characters.";
  if (!c || !EMAIL_RE.test(String(c.email ?? "").trim())) e.email = "A valid email address is required.";
  if (!c || !isStr(c.phone, 1, 30) || String(c.phone).replace(/[\s()+-]/g, "").length < 7 || String(c.phone).replace(/[\s()+-]/g, "").length > 15)
    e.phone = "Please enter a valid phone number.";

  const r = p.resume;
  if (!r || !isStr(r.fileName, 1, 200)) e.resume = "Please upload your resume.";
  else {
    const ext = r.fileName.split(".").pop()?.toLowerCase() ?? "";
    if (!RESUME_EXTENSIONS.includes(ext)) e.resume = "Resume must be a PDF, DOC or DOCX file.";
    else if (!(r.mimeType in RESUME_MIME_TYPES) && r.mimeType !== "") e.resume = "Resume must be a PDF, DOC or DOCX file.";
    else if (!Number.isFinite(r.sizeBytes) || r.sizeBytes <= 0 || r.sizeBytes > MAX_RESUME_BYTES) e.resume = "Resume must be 3 MB or smaller.";
    else if (typeof r.contentBase64 !== "string" || r.contentBase64.length === 0 || r.contentBase64.length > Math.ceil((MAX_RESUME_BYTES * 4) / 3) + 8)
      e.resume = "Resume file is missing or too large.";
  }
  return e;
}
