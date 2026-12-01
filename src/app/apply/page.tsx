"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  FileText,
  GraduationCap,
  HelpCircle,
  Layers,
  Loader2,
  Lock,
  Medal,
  MessagesSquare,
  Plus,
  Rocket,
  School,
  Search,
  Send,
  Shuffle,
  Sparkles,
  Sprout,
  Target,
  X,
} from "lucide-react";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { rolePath } from "@/lib/role-slug";
import { actDomainDataset, actJobRoleDetail } from "@/data/assessment-dataset";
import { allSkills, matchDomain, skillInStack } from "@/lib/assessment-match";
import {
  EDUCATION_OPTIONS,
  EXPERIENCE_OPTIONS,
  MIN_SKILLS,
  STATUS_OPTIONS,
  WORK_AUTH_OPTIONS,
  WORK_AUTH_OTHER,
  validateContact,
} from "@/lib/application-schema";
import "./apply.css";

const RETURN_KEY = "cs-assessment-return";
const SNAPSHOT_KEY = "cs-assessment-snapshot";
const CALENDLY_URL = "https://calendly.com/services-actcornerstone/30min";

type Stage = "intro" | "details" | 1 | 2 | 3 | 4 | 5 | "result" | "plan";

const PROGRESS: Record<string, number> = { details: 8, 1: 25, 2: 42, 3: 58, 4: 74, 5: 90 };

const TRACK = [
  { key: "details", label: "Your details" },
  { key: 1, label: "Experience" },
  { key: 2, label: "Current status" },
  { key: 3, label: "Work authorization" },
  { key: 4, label: "Education" },
  { key: 5, label: "Top skills" },
] as const;

const OPTION_ICONS: Record<string, LucideIcon> = {
  "Student / No experience": GraduationCap,
  "0-1 year": Sprout,
  "1-3 years": Layers,
  "3-6 years": Briefcase,
  "6+ years": Award,
  "Currently employed": Briefcase,
  "Actively job seeking": Search,
  "Student / Recent grad": GraduationCap,
  "Career switching": Shuffle,
  "High School / Diploma": School,
  "Bachelor's degree": BookOpen,
  "Master's degree": Award,
  "PhD / Doctorate": Medal,
};

const PLAN_STEPS: { title: string; icon: LucideIcon; desc: string; note: string }[] = [
  { title: "Resume Optimization", icon: FileText, desc: "We analyze your experience and skills to build 3 targeted, role-specific resume variants designed to bypass automated ATS scanners.", note: "ATS-optimized formatting ensures your resume is read by humans, not bots." },
  { title: "Job Sourcing & Marketing", icon: Send, desc: "We handle your submissions completely, applying to 50+ targeted positions per campaign cycle across Jobright, LinkedIn, and visa-sponsoring US employers.", note: "Sourcing runs in the background daily, saving you 25+ hours every week." },
  { title: "Deep Interview Readiness", icon: MessagesSquare, desc: "We prepare you with technical questions (SQL, Python, ML concepts) and behavioral mock reviews using the structured STAR format.", note: "Role-specific mock evaluations eliminate anxiety before your interviews." },
  { title: "Certifications & Training", icon: Award, desc: "We align your profile skills with industry-vetted certifications (AWS, Terraform, Snowflake, PyTorch) that US recruiters actively value.", note: "Bridging technical gaps adds instant credibility to your profile." },
  { title: "Final Audit & Campaign Launch", icon: Rocket, desc: "A final structural review of your targets and profile with your dedicated Curator before activating your outreach cycle.", note: "Your job search, fully managed. The next milestone is your offer letter." },
];

/** Eases a number up from 0 to `target` once `run` is true. Respects reduced motion. */
function useCountUp(target: number, run: boolean) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!run) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduce ? 1 : 1200;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, run]);
  return run ? value : 0;
}

function Choice({
  label,
  hint,
  icon: Icon,
  index,
  selected,
  onPick,
}: {
  label: string;
  hint?: string;
  icon?: LucideIcon;
  index: number;
  selected: boolean;
  onPick: () => void;
}) {
  return (
    <button type="button" role="radio" aria-checked={selected} className="as-choice" onClick={onPick}>
      {Icon && (
        <span className="as-choice__icon">
          <Icon size={18} />
        </span>
      )}
      <span className="as-choice__text">
        <span className="as-choice__label">{label}</span>
        {hint && <span className="as-choice__hint">{hint}</span>}
      </span>
      <span className="as-choice__key" aria-hidden="true">
        {selected ? <Check size={14} /> : index + 1}
      </span>
    </button>
  );
}

export default function AssessmentPage() {
  const [stage, setStage] = useState<Stage>("intro");
  const [planStep, setPlanStep] = useState(0);
  const [contact, setContact] = useState({ name: "", email: "", phone: "" });
  const [experience, setExperience] = useState("");
  const [status, setStatus] = useState("");
  const [workAuthorization, setWorkAuthorization] = useState("");
  const [education, setEducation] = useState("");
  const [skills, setSkills] = useState<string[]>([]);
  const [customSkills, setCustomSkills] = useState<string[]>([]);
  const [skillQuery, setSkillQuery] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const leadId = useRef<string | null>(null);

  const firstName = contact.name.trim().split(/\s+/)[0] || "";
  const skillOptions = useMemo(() => [...allSkills(), ...customSkills], [customSkills]);
  const result = useMemo(() => (stage === "result" || stage === "plan" ? matchDomain(skills) : null), [stage, skills]);
  const lean = useMemo(() => (stage === 5 && skills.length >= 3 ? matchDomain(skills) : null), [stage, skills]);
  const matchShown = useCountUp(result?.percent ?? 0, stage === "result");

  // Every step is its own browser-history entry, so the browser/phone Back button
  // steps back one screen at a time instead of leaving /apply.
  useEffect(() => {
    // Coming back (browser Back) from a role roadmap page: restore the saved answers and step.
    // Next's client-side Back is a popstate, so we use a flag set when the role card was clicked.
    let restored = false;
    if (sessionStorage.getItem(RETURN_KEY)) {
      try {
        const snap = JSON.parse(sessionStorage.getItem(SNAPSHOT_KEY) || "null");
        if (snap && snap.stage) {
          setContact(snap.contact);
          setExperience(snap.experience);
          setStatus(snap.status);
          setWorkAuthorization(snap.workAuthorization);
          setEducation(snap.education);
          setSkills(snap.skills);
          setCustomSkills(snap.customSkills);
          setPlanStep(snap.planStep ?? 0);
          leadId.current = snap.leadId ?? null;
          setStage(snap.stage as Stage);
          window.history.replaceState({ ...window.history.state, asmt: snap.stage }, "");
          restored = true;
        }
      } catch {}
    }
    // A refresh loses the answers, so otherwise restart at the intro and drop any stale step.
    if (!restored) {
      sessionStorage.removeItem(SNAPSHOT_KEY);
      window.history.replaceState({ ...window.history.state, asmt: "intro" }, "");
    }
    const onPop = (e: PopStateEvent) => {
      const s = e.state && typeof e.state === "object" && "asmt" in e.state ? (e.state.asmt as Stage) : "intro";
      setErrors({});
      setStage(s);
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // Keep answers so they survive a visit to a role roadmap page and back.
  useEffect(() => {
    if (stage === "intro") return;
    sessionStorage.setItem(
      SNAPSHOT_KEY,
      JSON.stringify({ stage, planStep, contact, experience, status, workAuthorization, education, skills, customSkills, leadId: leadId.current }),
    );
  }, [stage, planStep, contact, experience, status, workAuthorization, education, skills, customSkills]);

  const go = (s: Stage) => {
    sessionStorage.removeItem(RETURN_KEY);
    setErrors({});
    window.history.pushState({ ...window.history.state, asmt: s }, "");
    setStage(s);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const goBack = () => window.history.back();

  const post = async (payload: unknown) => {
    const res = await fetch("/api/applications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, data };
  };

  const submitDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    const v = validateContact(contact);
    setErrors(v);
    if (Object.keys(v).length > 0) return;
    setSaving(true);
    try {
      // Saved immediately so the lead exists even if the assessment is abandoned.
      const { ok, data } = await post({ action: "start", contact });
      if (ok && data.id) leadId.current = data.id;
      else if (!ok && data.details) {
        setErrors(data.details);
        return;
      }
    } catch {
      // Saving is best-effort; never block the candidate from continuing.
    } finally {
      setSaving(false);
    }
    go(1);
  };

  const choiceFor = (s: 1 | 2 | 3 | 4) =>
    s === 1
      ? { options: [...EXPERIENCE_OPTIONS] as string[], value: experience, set: setExperience, key: "experience", msg: "Please select an experience level to continue." }
      : s === 2
        ? { options: [...STATUS_OPTIONS] as string[], value: status, set: setStatus, key: "status", msg: "Please select a status to continue." }
        : s === 3
          ? { options: [...WORK_AUTH_OPTIONS, WORK_AUTH_OTHER] as string[], value: workAuthorization, set: setWorkAuthorization, key: "workAuthorization", msg: "Please select a work authorization to continue." }
          : { options: [...EDUCATION_OPTIONS] as string[], value: education, set: setEducation, key: "education", msg: "Please select an education level to continue." };

  const continueFrom = (s: 1 | 2 | 3 | 4) => {
    const c = choiceFor(s);
    if (!c.value) {
      setErrors({ [c.key]: c.msg });
      return;
    }
    if (s === 3 && leadId.current) {
      void post({ action: "progress", id: leadId.current, workAuthorization: c.value }).catch(() => {});
    }
    go((s + 1) as Stage);
  };

  // Keyboard: 1-9 picks an option, Enter continues (never while typing in a field).
  useEffect(() => {
    if (typeof stage !== "number" || stage === 5) return;
    const s = stage as 1 | 2 | 3 | 4;
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA")) return;
      const c = choiceFor(s);
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= c.options.length) {
        c.set(c.options[n - 1]);
        setErrors({});
      } else if (e.key === "Enter" && c.value && el?.tagName !== "BUTTON") {
        continueFrom(s);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, experience, status, workAuthorization, education]);

  const toggleSkill = (s: string) =>
    setSkills((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));

  const q = skillQuery.trim();
  const filteredSkills = useMemo(
    () => skillOptions.filter((s) => !q || s.toLowerCase().includes(q.toLowerCase())),
    [skillOptions, q]
  );
  const canAddCustom = q.length > 0 && !skillOptions.some((s) => s.toLowerCase() === q.toLowerCase());

  const addSkillFromQuery = () => {
    if (!q) return;
    const existing = skillOptions.find((s) => s.toLowerCase() === q.toLowerCase());
    if (existing) {
      if (!skills.includes(existing)) setSkills((p) => [...p, existing]);
    } else {
      setCustomSkills((p) => [...p, q]);
      setSkills((p) => [...p, q]);
    }
    setSkillQuery("");
  };

  const findDomain = () => {
    if (skills.length < MIN_SKILLS) {
      setErrors({ skills: `Please select at least ${MIN_SKILLS} technical skills to receive an accurate domain match.` });
      return;
    }
    const m = matchDomain(skills);
    if (leadId.current) {
      void post({
        action: "complete",
        id: leadId.current,
        experience,
        status,
        workAuthorization,
        education,
        skills,
        matchedDomain: m.domain,
        matchPercent: m.percent,
      }).catch(() => {});
    }
    go("result");
  };

  const fieldError = (k: string) => (errors[k] ? <p className="as-error" role="alert">{errors[k]}</p> : null);

  const domain = result ? actDomainDataset[result.domain] : null;
  const roles = result ? actJobRoleDetail.filter((r) => r.domain === result.domain) : [];
  const isResult = stage === "result";
  const activeIdx = stage === "intro" ? -1 : stage === "details" ? 0 : typeof stage === "number" ? stage : TRACK.length;
  const progress = typeof stage === "number" || stage === "details" ? PROGRESS[String(stage)] : 0;

  const stepHeader = (n: number) => (
    <div className="as-topbar">
      <button type="button" className="as-back" onClick={goBack}><ArrowLeft size={15} /> Back</button>
      <span className="as-stepcount">Step {n} of 5</span>
    </div>
  );

  const choiceStep = (s: 1 | 2 | 3 | 4, title: string, sub: string) => {
    const c = choiceFor(s);
    return (
      <div className="as-card" key={`step-${s}`}>
        {stepHeader(s)}
        <h2 className="as-q">{title}</h2>
        <p className="as-sub">{sub}</p>
        {s === 3 ? (
          <>
            <div className="as-choices as-choices--pills" role="radiogroup">
              {WORK_AUTH_OPTIONS.map((o, i) => (
                <Choice key={o} label={o} index={i} selected={workAuthorization === o} onPick={() => { setWorkAuthorization(o); setErrors({}); }} />
              ))}
            </div>
            <div className="as-choices" role="radiogroup" style={{ marginTop: 12 }}>
              <Choice
                label="Other / Not sure"
                hint="We'll help you figure this out"
                icon={HelpCircle}
                index={WORK_AUTH_OPTIONS.length}
                selected={workAuthorization === WORK_AUTH_OTHER}
                onPick={() => { setWorkAuthorization(WORK_AUTH_OTHER); setErrors({}); }}
              />
            </div>
          </>
        ) : (
          <div className="as-choices" role="radiogroup">
            {c.options.map((o, i) => (
              <Choice key={o} label={o} icon={OPTION_ICONS[o]} index={i} selected={c.value === o} onPick={() => { c.set(o); setErrors({}); }} />
            ))}
          </div>
        )}
        {fieldError(c.key)}
        <div className="as-actions">
          <button type="button" className="as-btn" onClick={() => continueFrom(s)}>Continue <ArrowRight size={16} /></button>
          <span className="as-keyhint">Press a number to choose, <kbd>Enter</kbd> to continue</span>
        </div>
      </div>
    );
  };

  return (
    <main className="as-page">
      <SiteHeader />

      <div className={`as-shell ${isResult ? "as-shell--result" : ""}`}>
        {!isResult && (
          <aside className="as-aside">
            <div className="as-aside__bg" aria-hidden="true" />
            <div className="as-aside__glow" aria-hidden="true" />
            <div className="as-aside__inner">
              <span className="as-eyebrow"><span className="as-dot" /> Career Alignment Assessment</span>
              <h1 className="as-aside__title">
                Find exactly where you fit in the US tech market<span className="as-accent">.</span>
              </h1>
              <ol className="as-track" aria-label="Assessment progress">
                {TRACK.map((t, i) => {
                  const state = i < activeIdx ? "done" : i === activeIdx ? "active" : "todo";
                  return (
                    <li key={String(t.key)} className={`as-track__item as-track__item--${state}`}>
                      <span className="as-track__badge">{state === "done" ? <Check size={13} /> : i + 1}</span>
                      <span className="as-track__label">{t.label}</span>
                    </li>
                  );
                })}
              </ol>
              <div className="as-aside__foot">
                <span><Clock size={14} /> About 2 minutes</span>
                <span><Lock size={14} /> Private. No spam, ever.</span>
              </div>
            </div>
          </aside>
        )}

        <section className="as-main" aria-live="polite">
          {typeof stage === "number" || stage === "details" ? (
            <div className="as-progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
              <div className="as-progress__bar" style={{ width: `${progress}%` }} />
            </div>
          ) : null}

          <div className="as-scroll">
          {stage === "intro" && (
            <div className="as-card as-card--intro" key="intro">
              <span className="as-eyebrow as-eyebrow--dark">Welcome</span>
              <h2 className="as-q as-q--lg">This will take just 2 minutes.</h2>
              <p className="as-sub">
                A few quick questions about your background, then we show you exactly where you fit and what the path looks like.
              </p>
              <div className="as-points">
                <div className="as-point"><span><Sparkles size={18} /></span><div><strong>No long forms</strong><p>Quick tap-through questions. Nothing complicated.</p></div></div>
                <div className="as-point"><span><Compass size={18} /></span><div><strong>No pressure</strong><p>You&apos;re exploring, not committing. Go at your own pace.</p></div></div>
                <div className="as-point"><span><Target size={18} /></span><div><strong>Personalized results</strong><p>Your answers shape your domain matches, no generic advice.</p></div></div>
              </div>
              <div className="as-actions">
                <button type="button" className="as-btn" onClick={() => go("details")}>Start assessment <ArrowRight size={16} /></button>
              </div>
            </div>
          )}

          {stage === "details" && (
            <div className="as-card" key="details">
              <div className="as-topbar">
                <button type="button" className="as-back" onClick={goBack}><ArrowLeft size={15} /> Back</button>
                <span />
              </div>
              <h2 className="as-q">First, who are we talking to?</h2>
              <p className="as-sub">A few details so we can save your results and follow up with the right matches.</p>
              <form onSubmit={submitDetails} noValidate>
                <div className="as-field">
                  <label htmlFor="as-name">Full name <span>*</span></label>
                  <input id="as-name" className="as-input" autoComplete="name" autoFocus value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} placeholder="e.g. Priya Sharma" />
                  {fieldError("name")}
                </div>
                <div className="as-field">
                  <label htmlFor="as-email">Email address <span>*</span></label>
                  <input id="as-email" type="email" className="as-input" autoComplete="email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} placeholder="you@email.com" />
                  {fieldError("email")}
                </div>
                <div className="as-field">
                  <label htmlFor="as-phone">Phone number <span>*</span></label>
                  <input id="as-phone" type="tel" inputMode="tel" className="as-input" autoComplete="tel" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} placeholder="(999) 999-9999" />
                  {fieldError("phone")}
                </div>
                <div className="as-actions">
                  <button type="submit" className="as-btn" disabled={saving}>
                    {saving ? <><Loader2 size={16} className="as-spin" /> Saving…</> : <>Continue to assessment <ArrowRight size={16} /></>}
                  </button>
                </div>
                <p className="as-fine"><Lock size={12} /> Your details stay private. No spam, ever.</p>
              </form>
            </div>
          )}

          {stage === 1 && choiceStep(1, firstName ? `Nice to meet you, ${firstName}. How many years of experience do you have?` : "How many years of experience do you have?", "Be honest, we use this to suggest the best path for you.")}
          {stage === 2 && choiceStep(2, "What is your current status?", "This helps us understand where you are right now.")}
          {stage === 3 && choiceStep(3, "What is your work authorization?", "We use this to match you with the right opportunities.")}
          {stage === 4 && choiceStep(4, "What is your highest education level?", "This helps us understand your academic background.")}

          {stage === 5 && (
            <div className="as-card as-card--skills" key="skills">
              {stepHeader(5)}
              <h2 className="as-q">Select your top technical skills</h2>
              <p className="as-sub">Tap the ones you are comfortable with. We&apos;ll use them to match your domain.</p>

              <div className="as-meter">
                <svg viewBox="0 0 36 36" className="as-meter__ring" aria-hidden="true">
                  <circle cx="18" cy="18" r="15.5" className="as-meter__track" />
                  <circle cx="18" cy="18" r="15.5" className="as-meter__fill" style={{ strokeDashoffset: 97.4 * (1 - Math.min(skills.length, MIN_SKILLS) / MIN_SKILLS) }} />
                </svg>
                <div>
                  <strong>{skills.length >= MIN_SKILLS ? "Great, that's enough to match you." : `Pick at least ${MIN_SKILLS} skills`}</strong>
                  <span>{skills.length} selected{skills.length < MIN_SKILLS ? ` · ${MIN_SKILLS - skills.length} to go` : " · add more for a sharper match"}</span>
                </div>
              </div>

              {lean && (
                <div className="as-lean" key={lean.domain}>
                  <Sparkles size={15} /> Early signal: your skills lean toward <strong>{lean.domain}</strong>
                </div>
              )}

              {skills.length > 0 && (
                <div className="as-tray" aria-label="Selected skills">
                  {skills.map((s) => (
                    <button key={s} type="button" className="as-tag" onClick={() => toggleSkill(s)} aria-label={`Remove ${s}`}>
                      {s} <X size={12} />
                    </button>
                  ))}
                </div>
              )}

              <div className="as-search">
                <Search size={16} />
                <input
                  className="as-search__input"
                  aria-label="Search or add a skill"
                  placeholder="Search skills, or type your own and press Enter"
                  value={skillQuery}
                  maxLength={60}
                  onChange={(e) => setSkillQuery(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addSkillFromQuery(); } }}
                />
                {canAddCustom && (
                  <button type="button" className="as-search__add" onClick={addSkillFromQuery}><Plus size={13} /> Add &ldquo;{q}&rdquo;</button>
                )}
              </div>

              <div className="as-skills">
                {filteredSkills.map((s) => (
                  <button key={s} type="button" aria-pressed={skills.includes(s)} className={`as-chip ${skills.includes(s) ? "as-chip--on" : ""}`} onClick={() => toggleSkill(s)}>
                    {skills.includes(s) && <Check size={12} />} {s}
                  </button>
                ))}
                {filteredSkills.length === 0 && !canAddCustom && <p className="as-empty">No skills match that search.</p>}
              </div>
              <p className="as-fine" style={{ marginTop: 10 }}>We map the skills you add to the domains they fit best, so your results reflect the full stack you know.</p>
              {fieldError("skills")}

              <div className="as-actions">
                <button type="button" className="as-btn" disabled={skills.length < MIN_SKILLS} onClick={findDomain}>Find my domain <ArrowRight size={16} /></button>
              </div>
            </div>
          )}

          {stage === "result" && result && domain && (
            <div className="as-result" key="result">
              <section className="as-rhero">
                <div className="as-rhero__bg" aria-hidden="true" />
                <div className="as-rhero__glow" aria-hidden="true" />
                <div className="as-rhero__inner">
                  <div className="as-rhero__copy">
                    <span className="as-eyebrow"><CheckCircle2 size={14} /> {firstName ? `${firstName}, you're closer than you think` : "You are closer to this path than you think"}</span>
                    <span className="as-rbadge">{domain.growth_rank}</span>
                    <h1 className="as-rtitle">{result.domain}</h1>
                    <p className="as-rdesc">{domain.description}</p>
                  </div>
                  <div className="as-gauge" role="img" aria-label={`${result.percent} percent match`}>
                    <svg viewBox="0 0 120 120">
                      <circle cx="60" cy="60" r="54" className="as-gauge__track" />
                      <circle cx="60" cy="60" r="54" className="as-gauge__fill" style={{ strokeDashoffset: 339.3 * (1 - matchShown / 100) }} />
                    </svg>
                    <div className="as-gauge__num"><strong>{matchShown}%</strong><span>match</span></div>
                  </div>
                </div>
              </section>

              <div className="as-rwrap">
                <div className="as-stats">
                  {[
                    ["Salary range", domain.salary_range],
                    ["Open roles", domain.open_roles],
                    ["Growth rank", domain.growth_rank],
                    ["Hiring timeline", domain.hiring_timeline],
                  ].map(([k, v]) => (
                    <div key={k} className="as-stat"><span>{k}</span><strong>{v}</strong></div>
                  ))}
                </div>

                <div className="as-why"><h3>Why it matters</h3><p>{domain.why_it_matters}</p></div>

                <div className="as-stack">
                  <h3>Core tech stack</h3>
                  <p>The primary technologies for this domain. Skills you selected are highlighted.</p>
                  <div className="as-stack__chips">
                    {domain.core_tech_stack.map((t) => (
                      <span key={t} className={`as-tech ${skills.some((s) => skillInStack(s, [t])) ? "as-tech--on" : ""}`}>
                        {skills.some((s) => skillInStack(s, [t])) && <Check size={12} />} {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="as-rolehead">
                  <span className="as-eyebrow as-eyebrow--dark">Career paths</span>
                  <h2>Vetted roles in {result.domain}</h2>
                  <p>Where you start, and where each role can take you.</p>
                </div>
                <div className="as-roles">
                  {roles.map((r) => (
                    <Link key={r.job_title} href={rolePath(r.domain, r.job_title)} className="as-role" aria-label={`View ${r.job_title} roadmap`} onClick={() => sessionStorage.setItem(RETURN_KEY, "1")}>
                      <h3>{r.job_title}</h3>
                      <p>{r.career_path.current_role.description}</p>
                      <div className="as-role__path">
                        <div><span>Next</span>{r.career_path.next_milestone.title}</div>
                        <div><span>Goal</span>{r.career_path.ultimate_goal.title}</div>
                      </div>
                      <span className="as-role__btn">View Roadmap <ArrowRight size={14} /></span>
                    </Link>
                  ))}
                </div>

                <section className="as-cta">
                  <h2>Stop searching. Start interviewing.</h2>
                  <p>Get positioned, get prepared, and walk in ready. See how we would get you there, or talk to an advisor.</p>
                  <div className="as-cta__actions">
                    <button type="button" className="as-btn" onClick={() => { setPlanStep(0); go("plan"); }}>See my plan <ArrowRight size={16} /></button>
                    <a className="as-btn as-btn--ghost" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Book consultation</a>
                  </div>
                </section>
              </div>
            </div>
          )}

          {stage === "plan" && (() => {
            const p = PLAN_STEPS[planStep];
            const Icon = p.icon;
            return (
              <div className="as-card as-card--plan" key={`plan-${planStep}`}>
                <div className="as-topbar">
                  <span className="as-stepcount as-stepcount--left">Plan builder</span>
                  <span className="as-stepcount">Step {planStep + 1} of {PLAN_STEPS.length}</span>
                </div>
                <div className="as-dots" aria-hidden="true">
                  {PLAN_STEPS.map((_, i) => <span key={i} className={i <= planStep ? "on" : ""} />)}
                </div>
                <div className="as-planicon"><Icon size={28} /></div>
                <h2 className="as-q">{p.title}</h2>
                <p className="as-sub">{p.desc}</p>
                <div className="as-note"><Sparkles size={15} /> {p.note}</div>
                <div className="as-planbar">
                  <button type="button" className="as-back" onClick={() => (planStep === 0 ? goBack() : setPlanStep(planStep - 1))}>
                    <ArrowLeft size={15} /> Back
                  </button>
                  {planStep < PLAN_STEPS.length - 1 ? (
                    <button type="button" className="as-btn as-btn--inline" onClick={() => setPlanStep(planStep + 1)}>Next step <ArrowRight size={16} /></button>
                  ) : (
                    <a className="as-btn as-btn--inline" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Activate plan <Compass size={16} /></a>
                  )}
                </div>
              </div>
            );
          })()}
          </div>
        </section>
      </div>

      <SiteFooter />
    </main>
  );
}
