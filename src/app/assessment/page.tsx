import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import "../contact.css";
import "./assessment.css";

export const metadata = {
  title: "Career Assessment & Enrollment | CORNERSTONE",
  description:
    "Skilled but getting no callbacks? Take the career assessment or book a consultation to find out what employers see.",
};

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
          <p className="cs-assess-card__note">Takes 2 minutes · Launches your technical profile</p>
        </div>

        <p className="cs-assess-hire">
          Looking to hire instead? <Link href="/contact">Go here</Link>
        </p>
      </section>

      <SiteFooter />
    </main>
  );
}
