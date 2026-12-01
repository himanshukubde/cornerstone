import { ArrowRight, ChevronRight } from "lucide-react";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { industryData } from "@/data/navigation-data";
import "@/app/services/[slug]/service-detail.css";
import "./industry.css";

export const metadata = {
  title: "Industry Solutions & Sector Expertise | CORNERSTONE",
  description:
    "Tailored consulting and talent solutions across Healthcare, Financial Services, Public Sector, Technology, Fortune 100, and Higher Education.",
};

const stats = [
  ["17+", "Distinct Industry Sectors"],
  ["37+", "Countries Worldwide"],
  ["90%", "Fortune 100 Penetration"],
  ["25+ Yrs", "Consulting Excellence"],
];

export default function IndustryPage() {
  return (
    <main className="ind-page">
      <SiteHeader />

      <section className="cs-detail-hero">
        <div
          className="cs-detail-hero__bg"
          style={{ backgroundImage: 'url("/images/nav/nav-industry.jpg")' }}
        />
        <div className="cs-detail-hero__glow" />
        <div className="cs-detail-hero__inner">
          <nav className="cs-detail-hero__breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={13} />
            <span style={{ color: "#fff" }}>Industry</span>
          </nav>
          <h1 className="cs-detail-hero__title">
            Deep Domain Insight Across Global Ecosystems
          </h1>
          <p className="cs-detail-hero__subtitle">
            Every industry faces unique regulatory pressures, competitive dynamics, and operational bottlenecks. At Cornerstone, our consultants are sector veterans who understand the specific nuances of your market.
          </p>
          <div className="cs-detail-hero__actions">
            <Link href="/contact" className="cs-btn-hero-primary">
              Consult an Industry Specialist <ArrowRight size={15} />
            </Link>
            <a href="#industry-sectors" className="cs-btn-secondary">
              Explore Sectors
            </a>
          </div>
        </div>
      </section>

      <section className="ind-bar">
        <div className="ind-bar__inner">
          {stats.map(([value, label]) => (
            <div key={label}>
              <div className="ind-bar__val">{value}</div>
              <div className="ind-bar__label">{label}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="industry-sectors" className="ind-sectors">
        <div className="ind-sectors__head">
          <span className="ind-eyebrow">Sector Solutions</span>
          <h2 className="ind-sectors__title">
            Tailored Advisory for Every High-Stakes Environment
          </h2>
          <p className="ind-sectors__desc">
            Select your industry sector below to see our specialized methodologies, regulatory capabilities, and proven case highlights.
          </p>
        </div>

        <div className="ind-grid">
          {industryData.map((ind, index) => (
            <div key={ind.id} className="ind-card">
              <div
                className="ind-card__img"
                style={{ backgroundImage: `url("${ind.img}")` }}
              >
                <div className="ind-card__shade" />
                <span className="ind-card__tag">Sector 0{index + 1}</span>
                <h3 className="ind-card__title">{ind.title}</h3>
              </div>
              <div className="ind-card__body">
                <span className="ind-card__sub">{ind.subtitle}</span>
                <p className="ind-card__text">{ind.tagline}</p>
                <div className="ind-card__subs">
                  <span className="ind-card__subs-label">
                    Core Sub-Sectors ({ind.items.length}):
                  </span>
                  <div className="ind-chips">
                    {ind.items.slice(0, 4).map((sub) => (
                      <span key={sub.num} className="ind-chip">
                        {sub.title}
                      </span>
                    ))}
                    {ind.items.length > 4 && (
                      <span className="ind-chip ind-chip--more">
                        +{ind.items.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className="ind-card__foot">
                <Link href={`/industry/${ind.id}`} className="ind-card__btn">
                  Explore {ind.title} Practice <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="cs-cta-editorial">
        <div className="cs-cta-editorial__inner">
          <div className="cs-cta-editorial__content">
            <span className="cs-cta-editorial__eyebrow">Sector Leadership</span>
            <h2 className="cs-cta-editorial__title">
              Facing Multi-Industry Regulatory or Operational Complexity?
            </h2>
            <p className="cs-cta-editorial__desc">
              Our cross-functional teams bring together clinical, financial, digital, and public policy practitioners to tackle hybrid transformation challenges.
            </p>
          </div>
          <div className="cs-cta-editorial__actions">
            <Link href="/contact" className="cs-btn-primary">
              Contact Industry Leaders <ArrowRight size={15} />
            </Link>
            <Link href="/services" className="cs-btn-text">
              Explore All Services <ChevronRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
