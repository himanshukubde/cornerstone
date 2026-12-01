import Link from "next/link";
import { ArrowRight, Lock, Route, Target, UserCheck } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import "../contact.css";
import "./assessment.css";

export const metadata = {
  title: "Career Assessment & Enrollment | CORNERSTONE",
  description:
    "Skilled but getting no callbacks? Take the career assessment or book a consultation to find out what employers see.",
};

const steps = [
  { icon: UserCheck, title: "Tell us about you", text: "A few quick tap-through questions. No long forms." },
  { icon: Target, title: "Pick your skills", text: "Select the technologies you work with." },
  { icon: Route, title: "See where you fit", text: "Get your best-fit domain, roles and career path." },
];

const CALENDLY_URL = "https://calendly.com/services-actcornerstone/30min";

export default function AssessmentPage() {
  return (
    <main className="cs-contact-page">
      <SiteHeader />

      <section className="cs-contact-hero">
        <div className="cs-contact-hero__bg" aria-hidden="true" />
        <div className="cs-contact-hero__glow" aria-hidden="true" />
        <div className="cs-contact-hero__inner">
          <div className="cs-contact-hero__badge">
            <span className="cs-contact-hero__dot" />
            <span>Assessment &amp; Enrollment</span>
          </div>
          <h1 className="cs-contact-hero__title cs-assess-hero__title">
            You&apos;re good at what you do.
            <br />
            So why is it so quiet?
          </h1>
          <p className="cs-contact-hero__subtitle">
            Skilled people get passed over every day. Usually for a reason no one ever explains to them.
          </p>
          <p className="cs-assess-hero__tagline">We&apos;ll show you what they see.</p>
        </div>
      </section>

      <section className="cs-assess-section">
        <div className="cs-assess-card">
          <span className="cs-assess-card__eyebrow">Get started</span>
          <h2 className="cs-assess-card__title">Find out where you fit in the US tech market</h2>
          <p className="cs-assess-card__lead">
            For tech professionals seeking a strategic career placement:
          </p>
          <div className="cs-assess-actions">
            <Link href="/apply" className="cs-assess-btn cs-assess-btn--solid">
              Take Career Assessment <ArrowRight size={15} />
            </Link>
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cs-assess-btn"
            >
              Book consultation
            </a>
          </div>
          <p className="cs-assess-card__note">
            <Lock size={13} /> Takes 2 minutes · Launches your technical profile · Private, no spam
          </p>
        </div>

        <ol className="cs-assess-steps">
          {steps.map((s, i) => (
            <li key={s.title} className="cs-assess-step">
              <span className="cs-assess-step__icon"><s.icon size={20} /></span>
              <span className="cs-assess-step__label">Step {i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>

        <p className="cs-assess-hire">
          Looking to hire instead? <Link href="/contact">Go here</Link>
        </p>
      </section>

      <SiteFooter />
    </main>
  );
}
