"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, Download, Loader2, ShieldCheck, Clock, Users } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { renderApplicationImage } from "@/lib/application-image";
import {
  EDUCATION_OPTIONS,
  EXPERIENCE_OPTIONS,
  MAX_RESUME_BYTES,
  MAX_SKILLS,
  MIN_SKILLS,
  RESUME_EXTENSIONS,
  SKILL_SUGGESTIONS,
  STATUS_OPTIONS,
  WORK_AUTH_OPTIONS,
  WORK_AUTH_OTHER,
  validateApplication,
  type ApplicationPayload,
} from "@/lib/application-schema";
import "./apply.css";
import "../contact.css";

type StepKey = "experience" | "status" | "auth" | "education" | "education-detail" | "skills" | "contact";
const STEPS: { key: StepKey; label: string; n: number }[] = [
  { key: "experience", label: "Experience", n: 1 },
  { key: "status", label: "Status", n: 2 },
  { key: "auth", label: "Work authorization", n: 3 },
  { key: "education", label: "Education level", n: 4 },
  { key: "education-detail", label: "Education details", n: 4 },
  { key: "skills", label: "Top skills", n: 5 },
  { key: "contact", label: "Contact & resume", n: 6 },
];

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1] ?? "");
    reader.onerror = () => reject(new Error("Could not read the resume file."));
    reader.readAsDataURL(file);
  });
}

function OptionList({ options, value, onPick, grid }: { options: readonly string[]; value: string; onPick: (v: string) => void; grid?: boolean }) {
  return (
    <div className={`cs-apply-options ${grid ? "cs-apply-options--grid" : ""}`} role="radiogroup">
      {options.map((o) => (
        <button key={o} type="button" role="radio" aria-checked={value === o} className="cs-apply-option" onClick={() => onPick(o)}>
          {o}
        </button>
      ))}
    </div>
  );
}

export default function ApplyPage() {
  const [stepIndex, setStepIndex] = useState(0);
  const [experience, setExperience] = useState("");
  const [status, setStatus] = useState("");
  const [workAuthorization, setWorkAuthorization] = useState("");
  const [eduLevel, setEduLevel] = useState("");
  const [edu, setEdu] = useState({ field: "", university: "", graduationYear: "", country: "" });
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");
  const [contact, setContact] = useState({ fullName: "", email: "", phone: "" });
  const [resume, setResume] = useState<File | null>(null);

  // Arriving from a job listing: /apply?job=<id>&title=<title>
  const search = useSyncExternalStore(
    () => () => {},
    () => window.location.search,
    () => ""
  );
  const job = useMemo(() => {
    const q = new URLSearchParams(search);
    const id = q.get("job")?.trim();
    const title = q.get("title")?.trim();
    return id && title ? { id: id.slice(0, 100), title: title.slice(0, 200) } : null;
  }, [search]);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [apiError, setApiError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ id: string; image: string } | null>(null);

  const step = STEPS[stepIndex];
  const progress = result ? 100 : Math.round((stepIndex / STEPS.length) * 100);

  const go = (i: number) => {
    setErrors({});
    setApiError(null);
    setStepIndex(i);
  };

  const choose = (setter: (v: string) => void, value: string) => {
    setter(value);
    // Single-choice steps advance on selection
    setTimeout(() => go(stepIndex + 1), 180);
  };

  // ---- skills ----
  const addSkill = (raw: string) => {
    const s = raw.trim();
    if (!s) return;
    if (skills.length >= MAX_SKILLS) {
      setErrors({ skills: `You can add up to ${MAX_SKILLS} skills.` });
      return;
    }
    if (skills.some((x) => x.toLowerCase() === s.toLowerCase())) {
      setErrors({ skills: "That skill is already added." });
      return;
    }
    setErrors({});
    setSkills((prev) => [...prev, s]);
    setSkillInput("");
  };
  const suggestions = useMemo(() => {
    const q = skillInput.trim().toLowerCase();
    const taken = new Set(skills.map((s) => s.toLowerCase()));
    return SKILL_SUGGESTIONS.filter((s) => !taken.has(s.toLowerCase()) && (!q || s.toLowerCase().includes(q))).slice(0, 6);
  }, [skillInput, skills]);

  // ---- step validation (shared rules, per step) ----
  const nextFromEducationDetail = () => {
    const e: Record<string, string> = {};
    if (edu.field.trim().length < 2) e.educationField = "Field of study is required.";
    if (edu.university.trim().length < 2) e.educationUniversity = "University is required.";
    if (!/^(19|20)\d{2}$/.test(edu.graduationYear.trim())) e.educationYear = "Enter a valid graduation year (e.g. 2024).";
    if (edu.country.trim().length < 2) e.educationCountry = "Country is required.";
    setErrors(e);
    if (Object.keys(e).length === 0) go(stepIndex + 1);
  };

  const buildPayload = async (): Promise<ApplicationPayload> => ({
    ...(job ? { job } : {}),
    experience,
    status,
    workAuthorization,
    education: { level: eduLevel, ...edu },
    skills,
    contact,
    resume: resume
      ? { fileName: resume.name, mimeType: resume.type, sizeBytes: resume.size, contentBase64: await fileToBase64(resume) }
      : { fileName: "", mimeType: "", sizeBytes: 0, contentBase64: "" },
  });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError(null);
    if (resume && resume.size > MAX_RESUME_BYTES) {
      setErrors({ resume: "Resume must be 3 MB or smaller." });
      return;
    }
    let payload: ApplicationPayload;
    try {
      payload = await buildPayload();
    } catch (err) {
      setErrors({ resume: err instanceof Error ? err.message : "Could not read the resume file." });
      return;
    }
    const v = validateApplication(payload);
    setErrors(v);
    if (Object.keys(v).length > 0) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.details) setErrors(data.details);
        throw new Error(data.error || "Failed to submit your application. Please try again.");
      }
      // Only after a confirmed save do we generate the summary image.
      const image = await renderApplicationImage(payload, {
        id: data.id,
        submittedAt: new Date().toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" }),
        advisorLead: workAuthorization === WORK_AUTH_OTHER,
      });
      setResult({ id: data.id, image });
    } catch (err) {
      setApiError(err instanceof Error ? err.message : "Failed to submit your application.");
    } finally {
      setSubmitting(false);
    }
  };

  const downloadImage = () => {
    if (!result) return;
    const a = document.createElement("a");
    a.href = result.image;
    a.download = `cornerstone-application-${result.id}.png`;
    a.click();
  };

  const fieldError = (k: string) => (errors[k] ? <p className="cs-apply-error" role="alert">{errors[k]}</p> : null);

  return (
    <main className="cs-contact-page">
      <SiteHeader />

      <section className="cs-contact-hero">
        <div className="cs-contact-hero__bg" aria-hidden="true" />
        <div className="cs-contact-hero__glow" aria-hidden="true" />
        <div className="cs-contact-hero__inner">
          <div className="cs-contact-hero__badge">
            <span className="cs-contact-hero__dot" />
            <span>Careers</span>
          </div>
          <h1 className="cs-contact-hero__title">
            Apply to<br />
            Cornerstone<span className="accent-dot">.</span>
          </h1>
          <p className="cs-contact-hero__subtitle">
            Six short steps. We use your answers to match you with the right opportunities and advisors.
          </p>
          <div className="cs-contact-hero__pills">
            <div className="cs-contact-hero__pill"><Clock size={15} /><span>About 3 minutes</span></div>
            <div className="cs-contact-hero__pill"><ShieldCheck size={15} /><span>Confidential</span></div>
            <div className="cs-contact-hero__pill"><Users size={15} /><span>Reviewed by our team</span></div>
          </div>
        </div>
      </section>

      <section className="cs-apply-section" aria-live="polite">
        <div className="cs-apply-progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
          <div className="cs-apply-progress__bar" style={{ width: `${progress}%` }} />
        </div>

        <div className="cs-form-card">
          {result ? (
            <div className="cs-apply-result">
              <div style={{ textAlign: "center" }}>
                <CheckCircle2 size={36} color="#1A237E" />
                <h2 className="cs-apply-question" style={{ marginTop: 10 }}>Application submitted.</h2>
                <p className="cs-apply-hint" style={{ marginBottom: 0 }}>
                  Thank you. Your reference is <strong>{result.id}</strong>. Below is a summary of what you submitted.
                  It was created on your device and is not shared publicly.
                </p>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={result.image} alt="Summary of your submitted application" />
              <div className="cs-apply-result__actions">
                <button type="button" className="cs-submit-btn" onClick={downloadImage}>
                  <Download size={16} /> Download summary image
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="cs-apply-topbar">
                {stepIndex > 0 ? (
                  <button type="button" className="cs-apply-back" onClick={() => go(stepIndex - 1)}>
                    <ArrowLeft size={15} /> Back
                  </button>
                ) : (
                  <span />
                )}
                <span className="cs-apply-step">Step {step.n} of 6 · {step.label}</span>
              </div>
              {job && <p className="cs-apply-note" style={{ textAlign: "left", margin: "-8px 0 16px" }}>Applying for: <strong>{job.title}</strong></p>}

              {step.key === "experience" && (
                <>
                  <h2 className="cs-apply-question">How many years of experience do you have?</h2>
                  <p className="cs-apply-hint">Be honest. We use this to suggest the best path for you.</p>
                  <OptionList options={EXPERIENCE_OPTIONS} value={experience} onPick={(v) => choose(setExperience, v)} />
                </>
              )}

              {step.key === "status" && (
                <>
                  <h2 className="cs-apply-question">What is your current status?</h2>
                  <p className="cs-apply-hint">Select one to continue.</p>
                  <OptionList options={STATUS_OPTIONS} value={status} onPick={(v) => choose(setStatus, v)} />
                </>
              )}

              {step.key === "auth" && (
                <>
                  <h2 className="cs-apply-question">What is your work authorization?</h2>
                  <p className="cs-apply-hint">We use this to match you with the right opportunities.</p>
                  <div className="cs-apply-options cs-apply-options--grid" role="radiogroup">
                    {WORK_AUTH_OPTIONS.map((o) => (
                      <button key={o} type="button" role="radio" aria-checked={workAuthorization === o} className="cs-apply-option" onClick={() => choose(setWorkAuthorization, o)}>
                        {o}
                      </button>
                    ))}
                    <button type="button" role="radio" aria-checked={workAuthorization === WORK_AUTH_OTHER} className="cs-apply-option cs-apply-option--wide" onClick={() => choose(setWorkAuthorization, WORK_AUTH_OTHER)}>
                      {WORK_AUTH_OTHER} → flags as high-priority advisor lead
                    </button>
                  </div>
                </>
              )}

              {step.key === "education" && (
                <>
                  <h2 className="cs-apply-question">What is your highest education?</h2>
                  <p className="cs-apply-hint">Select one to continue.</p>
                  <OptionList options={EDUCATION_OPTIONS} value={eduLevel} onPick={(v) => choose(setEduLevel, v)} />
                  <p className="cs-apply-note">Next, you&apos;ll add a few education details (field, university, graduation year, country).</p>
                </>
              )}

              {step.key === "education-detail" && (
                <>
                  <h2 className="cs-apply-question">Tell us about your education.</h2>
                  <p className="cs-apply-hint">{eduLevel}</p>
                  <div className="cs-form-row">
                    <div className="cs-form-group">
                      <label className="cs-label" htmlFor="edu-field">Field of study <span className="req">*</span></label>
                      <input id="edu-field" className="cs-input" value={edu.field} onChange={(e) => setEdu({ ...edu, field: e.target.value })} placeholder="e.g. Computer Science" />
                      {fieldError("educationField")}
                    </div>
                    <div className="cs-form-group">
                      <label className="cs-label" htmlFor="edu-uni">University <span className="req">*</span></label>
                      <input id="edu-uni" className="cs-input" value={edu.university} onChange={(e) => setEdu({ ...edu, university: e.target.value })} placeholder="e.g. University of Texas" />
                      {fieldError("educationUniversity")}
                    </div>
                  </div>
                  <div className="cs-form-row">
                    <div className="cs-form-group">
                      <label className="cs-label" htmlFor="edu-year">Graduation year <span className="req">*</span></label>
                      <input id="edu-year" className="cs-input" inputMode="numeric" maxLength={4} value={edu.graduationYear} onChange={(e) => setEdu({ ...edu, graduationYear: e.target.value.replace(/\D/g, "") })} placeholder="e.g. 2024" />
                      {fieldError("educationYear")}
                    </div>
                    <div className="cs-form-group">
                      <label className="cs-label" htmlFor="edu-country">Country <span className="req">*</span></label>
                      <input id="edu-country" className="cs-input" value={edu.country} onChange={(e) => setEdu({ ...edu, country: e.target.value })} placeholder="e.g. United States" />
                      {fieldError("educationCountry")}
                    </div>
                  </div>
                  <button type="button" className="cs-submit-btn" onClick={nextFromEducationDetail}>
                    Continue <ArrowRight size={16} />
                  </button>
                </>
              )}

              {step.key === "skills" && (
                <>
                  <h2 className="cs-apply-question">List your top skills.</h2>
                  <p className="cs-apply-hint">Start typing and we&apos;ll suggest matches. Add up to {MAX_SKILLS} skills you&apos;re most confident in.</p>
                  <div className="cs-apply-skill-row">
                    <input
                      className="cs-input"
                      aria-label="Add a skill"
                      value={skillInput}
                      onChange={(e) => setSkillInput(e.target.value)}
                      onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addSkill(skillInput); } }}
                      placeholder="e.g. Data Analysis, React, Python…"
                      maxLength={60}
                    />
                    <button type="button" className="cs-apply-add" onClick={() => addSkill(skillInput)} disabled={!skillInput.trim()}>Add</button>
                  </div>
                  {fieldError("skills")}

                  {suggestions.length > 0 && (
                    <>
                      <span className="cs-apply-label">Autocomplete suggestions</span>
                      <div className="cs-apply-chips">
                        {suggestions.map((s) => (
                          <button key={s} type="button" className="cs-apply-chip" onClick={() => addSkill(s)}>{s}</button>
                        ))}
                      </div>
                    </>
                  )}

                  {skills.length > 0 && (
                    <>
                      <span className="cs-apply-label">Added skills ({skills.length} of {MAX_SKILLS})</span>
                      <div className="cs-apply-chips">
                        {skills.map((s) => (
                          <button key={s} type="button" className="cs-apply-chip cs-apply-chip--added" aria-label={`Remove ${s}`} onClick={() => setSkills(skills.filter((x) => x !== s))}>
                            {s} ×
                          </button>
                        ))}
                      </div>
                    </>
                  )}

                  <button type="button" className="cs-submit-btn" style={{ marginTop: 24 }} disabled={skills.length < MIN_SKILLS} onClick={() => go(stepIndex + 1)}>
                    Find my best-fit domains <ArrowRight size={16} />
                  </button>
                  {skills.length < MIN_SKILLS && <p className="cs-apply-note">Add at least {MIN_SKILLS} skills to continue.</p>}
                </>
              )}

              {step.key === "contact" && (
                <form onSubmit={submit} noValidate>
                  <h2 className="cs-apply-question">Almost done. How do we reach you?</h2>
                  <p className="cs-apply-hint">Add your contact details and upload your resume (PDF, DOC or DOCX, up to 3 MB).</p>
                  {apiError && (
                    <div className="cs-apply-banner" role="alert">
                      <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                      <span>{apiError}</span>
                    </div>
                  )}
                  <div className="cs-form-group">
                    <label className="cs-label" htmlFor="ap-name">Full name <span className="req">*</span></label>
                    <input id="ap-name" className="cs-input" autoComplete="name" value={contact.fullName} onChange={(e) => setContact({ ...contact, fullName: e.target.value })} placeholder="e.g. Eleanor Vance" />
                    {fieldError("fullName")}
                  </div>
                  <div className="cs-form-row">
                    <div className="cs-form-group">
                      <label className="cs-label" htmlFor="ap-email">Email <span className="req">*</span></label>
                      <input id="ap-email" type="email" className="cs-input" autoComplete="email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} placeholder="you@email.com" />
                      {fieldError("email")}
                    </div>
                    <div className="cs-form-group">
                      <label className="cs-label" htmlFor="ap-phone">Phone <span className="req">*</span></label>
                      <input id="ap-phone" type="tel" className="cs-input" autoComplete="tel" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} placeholder="(999) 999-9999" />
                      {fieldError("phone")}
                    </div>
                  </div>
                  <div className="cs-form-group">
                    <label className="cs-label" htmlFor="ap-resume">Resume <span className="req">*</span></label>
                    <input
                      id="ap-resume"
                      type="file"
                      className="cs-input cs-apply-file"
                      accept={RESUME_EXTENSIONS.map((x) => `.${x}`).join(",")}
                      onChange={(e) => setResume(e.target.files?.[0] ?? null)}
                    />
                    {resume && <p className="cs-apply-note" style={{ textAlign: "left" }}>{resume.name} · {(resume.size / 1024).toFixed(0)} KB</p>}
                    {fieldError("resume")}
                  </div>
                  <button type="submit" className="cs-submit-btn" disabled={submitting}>
                    {submitting ? <><Loader2 size={16} className="cs-apply-spin" /> Submitting…</> : <>Submit application <ArrowRight size={16} /></>}
                  </button>
                </form>
              )}
            </>
          )}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
