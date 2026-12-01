import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  CalendarCheck,
  Check,
  Clock,
  Flag,
  Target,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { actDomainDataset, actJobRoleDetail } from "@/data/assessment-dataset";
import { rolePath, slugify } from "@/lib/role-slug";
import "./role.css";

const CALENDLY_URL = "https://calendly.com/services-actcornerstone/30min";

interface RolePageProps {
  params: Promise<{ domain: string; role: string }>;
}

function findRole(domain: string, role: string) {
  return actJobRoleDetail.find(
    (r) => slugify(r.domain) === domain && slugify(r.job_title) === role,
  );
}

export function generateStaticParams() {
  return actJobRoleDetail.map((r) => ({
    domain: slugify(r.domain),
    role: slugify(r.job_title),
  }));
}

export async function generateMetadata({ params }: RolePageProps) {
  const { domain, role } = await params;
  const job = findRole(domain, role);
  if (!job) return { title: "Career Roadmap | CORNERSTONE" };
  return {
    title: `${job.job_title} Career Path & Competencies | CORNERSTONE`,
    description: `Career roadmap, core competencies, and progression milestones for ${job.job_title} roles in ${job.domain}.`,
  };
}

export default async function RolePage({ params }: RolePageProps) {
  const { domain, role } = await params;
  const job = findRole(domain, role);
  if (!job) notFound();

  const { current_role, next_milestone, ultimate_goal } = job.career_path;
  const domainInfo = actDomainDataset[job.domain];
  const related = actJobRoleDetail
    .filter((r) => r.domain === job.domain && r.job_title !== job.job_title)
    .slice(0, 6);

  const steps = [
    { n: 1, label: "Current Stage", title: job.job_title, description: current_role.description },
    { n: 2, label: "Next Milestone", title: next_milestone.title, description: next_milestone.description },
    { n: 3, label: "Ultimate Goal", title: ultimate_goal.title, description: ultimate_goal.description },
  ];

  const faqs = [
    {
      q: `What does a ${job.job_title} do?`,
      a: current_role.description,
    },
    {
      q: `What are the core competencies for a ${job.job_title}?`,
      a: `The core competencies required are: ${job.core_competencies.map((c) => c.title).join(", ")}.`,
    },
    {
      q: `How can I advance from ${job.job_title} to ${ultimate_goal.title}?`,
      a: `The career roadmap starts at ${job.job_title}, progresses to ${next_milestone.title} (${next_milestone.description}), and ultimately aims to reach ${ultimate_goal.title} (${ultimate_goal.description}).`,
    },
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main className="rl-page">
      <SiteHeader />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* HERO */}
      <section className="rl-hero">
        <div className="rl-hero__glow" />
        <div className="rl-hero__inner">
          <div className="rl-hero__copy">
            <nav className="rl-crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <ChevronRight size={13} />
              <Link href="/apply">Assessment</Link>
              <ChevronRight size={13} />
              <span>{job.domain}</span>
            </nav>
            <span className="rl-badge"><i /> {job.domain} Career Pathway</span>
            <h1>{job.job_title}</h1>
            <p className="rl-lead">{current_role.description}</p>
            <div className="rl-hero__actions">
              <a href="#roadmap" className="rl-btn rl-btn--light">View career roadmap <ArrowRight size={15} /></a>
              <Link href="/apply" className="rl-btn rl-btn--outline"><ArrowLeft size={15} /> Back to assessment</Link>
            </div>
          </div>

          {domainInfo && (
            <aside className="rl-glance" aria-label={`${job.domain} market snapshot`}>
              <h2>{job.domain} market snapshot</h2>
              <ul>
                <li><Wallet size={18} /><div><span>Salary range</span><strong>{domainInfo.salary_range}</strong></div></li>
                <li><Target size={18} /><div><span>Open roles</span><strong>{domainInfo.open_roles}</strong></div></li>
                <li><TrendingUp size={18} /><div><span>Demand</span><strong>{domainInfo.growth_rank}</strong></div></li>
                <li><Clock size={18} /><div><span>Typical hiring timeline</span><strong>{domainInfo.hiring_timeline}</strong></div></li>
              </ul>
            </aside>
          )}
        </div>
      </section>

      {/* BODY */}
      <div className="rl-layout">
        <div className="rl-main">
          {/* Competencies */}
          <section id="competencies" className="rl-block">
            <span className="rl-eyebrow">What you need</span>
            <h2 className="rl-h2">Core competencies</h2>
            <p className="rl-intro">
              The fundamental skills and areas of expertise employers expect from a {job.job_title}.
            </p>
            <ol className="rl-comp">
              {job.core_competencies.map((c, i) => (
                <li key={c.title} className="rl-comp__item">
                  <span className="rl-comp__num">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{c.title}</h3>
                    <p>{c.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Roadmap */}
          <section id="roadmap" className="rl-block">
            <span className="rl-eyebrow">Where it leads</span>
            <h2 className="rl-h2">Your career roadmap</h2>
            <p className="rl-intro">
              The progression from your starting point to senior leadership in {job.domain}.
            </p>
            <ol className="rl-timeline">
              {steps.map((s) => (
                <li key={s.n} className={`rl-timeline__item rl-timeline__item--${s.n}`}>
                  <span className="rl-timeline__dot">{s.n === 3 ? <Flag size={16} /> : s.n}</span>
                  <div className="rl-timeline__card">
                    <span className="rl-timeline__label">{s.label}</span>
                    <h3>{s.title}</h3>
                    <p>{s.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Domain context */}
          {domainInfo && (
            <section className="rl-block">
              <span className="rl-eyebrow">The bigger picture</span>
              <h2 className="rl-h2">About the {job.domain} domain</h2>
              <p className="rl-text">{domainInfo.description}</p>
              <p className="rl-text">{domainInfo.why_it_matters}</p>
              <h3 className="rl-h3">Core tech stack</h3>
              <div className="rl-chips">
                {domainInfo.core_tech_stack.map((t) => <span key={t}>{t}</span>)}
              </div>
            </section>
          )}

          {/* FAQ */}
          <section className="rl-block">
            <span className="rl-eyebrow">Quick answers</span>
            <h2 className="rl-h2">Frequently asked questions</h2>
            <div className="rl-faq">
              {faqs.map((f) => (
                <details key={f.q} className="rl-faq__item">
                  <summary>
                    <span>{f.q}</span>
                    <ChevronDown size={18} />
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="rl-side">
          <div className="rl-side__card rl-side__card--cta">
            <span className="rl-eyebrow rl-eyebrow--light">Next step</span>
            <h3>Get positioned for {job.job_title} roles</h3>
            <p>Take the 2-minute assessment or talk to an advisor about your plan.</p>
            <Link href="/apply" className="rl-btn rl-btn--light rl-btn--block">
              Take career assessment <ArrowRight size={15} />
            </Link>
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="rl-btn rl-btn--outline rl-btn--block">
              <CalendarCheck size={15} /> Book consultation
            </a>
            <ul className="rl-side__facts">
              <li><Check size={14} /> Free, no long forms</li>
              <li><Check size={14} /> Personalised path and match score</li>
            </ul>
          </div>

          {related.length > 0 && (
            <div className="rl-side__card">
              <h4>More {job.domain} roles</h4>
              <div className="rl-related">
                {related.map((r) => (
                  <Link key={r.job_title} href={rolePath(r.domain, r.job_title)} className="rl-related__link">
                    <span>{r.job_title}</span>
                    <ChevronRight size={15} />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>

      <SiteFooter />
    </main>
  );
}
