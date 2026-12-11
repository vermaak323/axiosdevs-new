"use client";

import { PointerEvent as ReactPointerEvent, useState } from "react";
import { MotionConfig, motion, AnimatePresence } from "framer-motion";
import {
  BLUEPRINTS,
  BlueprintSpec,
  CategoryFilter,
  FILTER_TABS,
  SERVICES,
  STACK_PILLARS_LEFT,
  STACK_PILLARS_RIGHT,
  STUDIO_CONTACT,
} from "@/data/studio";
import { SmoothScrollAndGsap } from "./SmoothScrollAndGsap";
import { ShaderWorldCanvas } from "./ShaderWorldCanvas";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { SiteHeader } from "./SiteHeader";
import { BlueprintDialog } from "./BlueprintDialog";
import { ProjectInquiryForm } from "./ProjectInquiryForm";

const SPARKLINE_HEIGHTS = [42, 68, 54, 88, 62, 95, 76, 90, 58, 84, 72, 92];

function ServiceIcon({ id }: { id: string }) {
  switch (id) {
    case "svc-web":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
    case "svc-mobile":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="7" y="2" width="10" height="20" rx="2" />
          <line x1="12" y1="18" x2="12.01" y2="18" />
        </svg>
      );
    case "svc-design":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      );
    default:
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
          <polyline points="16 7 22 7 22 13" />
        </svg>
      );
  }
}

export function AxiosDevsExperience() {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("all");
  const [activeSpec, setActiveSpec] = useState<BlueprintSpec | null>(null);
  const [dialogTriggerEl, setDialogTriggerEl] = useState<HTMLElement | null>(null);
  const [selectedScopes, setSelectedScopes] = useState<string[]>(["Web Development"]);

  const visibleServices = SERVICES.filter(
    (item) => activeFilter === "all" || item.category === activeFilter
  );

  const toggleScope = (scope: string) => {
    setSelectedScopes((prev) =>
      prev.includes(scope) ? prev.filter((item) => item !== scope) : [...prev, scope]
    );
  };

  const handleOpenSpec = (bp: BlueprintSpec, trigger: HTMLButtonElement) => {
    setDialogTriggerEl(trigger);
    setActiveSpec(bp);
  };

  const handleSelectScopeFromDialog = (scopeValue: string) => {
    setSelectedScopes((prev) => (prev.includes(scopeValue) ? prev : [...prev, scopeValue]));
  };

  const handleSpotlightMove = (event: ReactPointerEvent<HTMLElement>) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollAndGsap />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <SiteHeader />

      <main id="main-content">
        {/* 01 / HERO */}
        <section id="hero" className="hero">
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-ambient-orb" aria-hidden="true" />
          <ShaderWorldCanvas />

          <div className="container hero-grid">
            <div>
              <div className="status-badge">
                <span className="status-dot" aria-hidden="true" />
                <span>Accepting Projects · {STUDIO_CONTACT.location}</span>
              </div>

              <h1 className="ds-h1 hero-h1">
                We Craft Digital{" "}
                <span className="font-accent accent-word">
                  Legacies.
                  <svg
                    className="accent-swoosh"
                    viewBox="0 0 220 12"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 9.5C58 2.5 148 1.5 217 7.5"
                      stroke="#065F46"
                      strokeWidth="3"
                      strokeLinecap="round"
                      opacity="0.38"
                    />
                  </svg>
                </span>
              </h1>

              <p className="hero-subtitle">
                {STUDIO_CONTACT.tagline} Bespoke web apps, mobile apps, and UI/UX systems engineered for speed.
              </p>

              <div className="hero-ctas">
                <a href="#contact" className="btn-rect">
                  Start Project →
                </a>
                <a href="#architecture" className="btn-ghost">
                  Our Work
                </a>
              </div>

              <div className="hero-stats">
                <div>
                  <div className="stat-val">
                    100<span>%</span>
                  </div>
                  <div className="stat-lbl">IP Ownership</div>
                </div>
                <div>
                  <div className="stat-val">
                    100<span>%</span>
                  </div>
                  <div className="stat-lbl">Bespoke</div>
                </div>
                <div>
                  <div className="stat-val">
                    Q1<span>–Q4</span>
                  </div>
                  <div className="stat-lbl">Intake</div>
                </div>
              </div>
            </div>

            <aside
              className="telemetry-card spotlight-card gsap-hero-aside"
              aria-label="Studio Stack"
              onPointerMove={handleSpotlightMove}
            >
              <div className="telemetry-top">
                <span>AXIOSDEVS // STACK</span>
                <span className="telemetry-pill">ZERO TEMPLATES</span>
              </div>

              <div className="telemetry-widget" aria-label="Live Engineering Telemetry">
                <div className="telemetry-widget-grid">
                  <div className="telemetry-metric">
                    <span className="telemetry-metric-dot" aria-hidden="true" />
                    <div className="telemetry-metric-text">
                      <span className="telemetry-metric-key">Build:</span>
                      <span className="telemetry-metric-val">Passing</span>
                    </div>
                  </div>
                  <div className="telemetry-metric">
                    <span className="telemetry-metric-dot" aria-hidden="true" />
                    <div className="telemetry-metric-text">
                      <span className="telemetry-metric-key">Lighthouse:</span>
                      <span className="telemetry-metric-val">99</span>
                    </div>
                  </div>
                  <div className="telemetry-metric">
                    <span className="telemetry-metric-dot" aria-hidden="true" />
                    <div className="telemetry-metric-text">
                      <span className="telemetry-metric-key">Edge Latency:</span>
                      <span className="telemetry-metric-val">28ms</span>
                    </div>
                  </div>
                  <div className="telemetry-metric">
                    <span className="telemetry-metric-dot" aria-hidden="true" />
                    <div className="telemetry-metric-text">
                      <span className="telemetry-metric-key">TypeScript:</span>
                      <span className="telemetry-metric-val">Strict</span>
                    </div>
                  </div>
                </div>

                <div className="telemetry-sparkline" aria-hidden="true">
                  <span className="telemetry-spark-label">PERF // 99.98%</span>
                  <div className="telemetry-spark-bars">
                    {SPARKLINE_HEIGHTS.map((pct, idx) => (
                      <span
                        key={idx}
                        className="telemetry-spark-bar"
                        style={{ height: `${pct}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="telemetry-rows">
                <div className="telemetry-row">
                  <strong>Web</strong>
                  <span>Next.js · TypeScript</span>
                </div>
                <div className="telemetry-row">
                  <strong>Mobile</strong>
                  <span>React Native · Flutter</span>
                </div>
                <div className="telemetry-row">
                  <strong>Design</strong>
                  <span>UI/UX · Systems</span>
                </div>
                <div className="telemetry-row">
                  <strong>Quality</strong>
                  <span>CI/CD · Speed</span>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Stack Marquee */}
        <div className="marquee-wrap" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="marquee-group">
                <span>NEXT.JS</span>
                <span className="marquee-dot">✦</span>
                <span>TYPESCRIPT</span>
                <span className="marquee-dot">✦</span>
                <span>REACT NATIVE</span>
                <span className="marquee-dot">✦</span>
                <span>FLUTTER</span>
                <span className="marquee-dot">✦</span>
                <span>UI/UX</span>
                <span className="marquee-dot">✦</span>
                <span>DESIGN SYSTEMS</span>
                <span className="marquee-dot">✦</span>
                <span>CORE WEB VITALS</span>
                <span className="marquee-dot">✦</span>
              </div>
            ))}
          </div>
        </div>

        {/* 02 / SERVICES */}
        <section id="services" className="section">
          <div className="container">
            <div className="section-head gsap-reveal">
              <div>
                <div className="eyebrow">01 / Services</div>
                <h2 className="ds-h2">
                  What We{" "}
                  <span className="font-accent" style={{ color: "var(--ds-color-text-9)" }}>
                    Build
                  </span>
                </h2>
              </div>

              <div className="tab-bar" role="tablist" aria-label="Filter services">
                {FILTER_TABS.map((tab) => {
                  const isActive = activeFilter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      className={`tab ${isActive ? "tab-active" : ""}`}
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(tab.key)}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="activeTabBg"
                          className="tab-pill-bg"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        />
                      )}
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <motion.div layout className="services-grid">
              <AnimatePresence mode="popLayout">
                {visibleServices.map((item) => (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.22 }}
                    className="service-card spotlight-card"
                    onPointerMove={handleSpotlightMove}
                  >
                    <div>
                      <div className="service-top">
                        <div className="service-ident">
                          <span className="service-icon">
                            <ServiceIcon id={item.id} />
                          </span>
                          <span className="service-idx">{item.idx}</span>
                        </div>
                        <span className={item.badgeVariant === "soon" ? "badge-soon" : "badge-live"}>
                          {item.badge}
                        </span>
                      </div>
                      <h3 className="ds-h3" style={{ marginTop: 14 }}>
                        {item.title}
                      </h3>
                      <p className="service-desc">{item.desc}</p>
                    </div>
                    <div className="chip-row">
                      {item.chips.map((chip) => (
                        <span key={chip} className="chip">
                          {chip}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* 03 / ARCHITECTURE & BLUEPRINTS */}
        <section id="architecture" className="section section-alt">
          <div className="container">
            <div className="section-head gsap-reveal">
              <div>
                <div className="eyebrow">02 / Architecture</div>
                <h2 className="ds-h2">How We Build</h2>
              </div>
              <a href="#contact" className="btn-pill">
                Book Call →
              </a>
            </div>

            <ArchitectureDiagram />

            <div className="showcase-grid gsap-stagger-group">
              {BLUEPRINTS.map((bp) => (
                <button
                  key={bp.id}
                  type="button"
                  className="showcase-card spotlight-card"
                  onClick={(e) => handleOpenSpec(bp, e.currentTarget)}
                  onPointerMove={handleSpotlightMove}
                  aria-label={`Inspect ${bp.title}`}
                >
                  <div className="showcase-media">
                    <img
                      src={bp.img}
                      width={1200}
                      height={900}
                      alt={bp.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="showcase-body">
                    <span className="showcase-tag">{bp.eyebrow}</span>
                    <h3 className="ds-h3">{bp.title}</h3>
                    <p>{bp.shortDesc}</p>
                    <span className="showcase-link">View Spec →</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 04 / METHOD */}
        <section id="method" className="section">
          <div className="container">
            <div className="section-head gsap-reveal">
              <div>
                <div className="eyebrow">03 / Method</div>
                <h2 className="ds-h2">
                  How We{" "}
                  <span className="font-accent" style={{ color: "var(--ds-color-text-9)" }}>
                    Ship
                  </span>
                </h2>
              </div>
            </div>

            <div className="method-layout">
              <div className="method-steps gsap-stagger-group">
                <article className="method-card spotlight-card" onPointerMove={handleSpotlightMove}>
                  <div className="method-num">01</div>
                  <div>
                    <h3 className="ds-h3">Strategy</h3>
                    <p>System architecture, positioning, and a clear roadmap.</p>
                  </div>
                </article>

                <article className="method-card spotlight-card" onPointerMove={handleSpotlightMove}>
                  <div className="method-num">02</div>
                  <div>
                    <h3 className="ds-h3">Design &amp; Build</h3>
                    <p>Custom UI systems paired with peer-reviewed production code.</p>
                  </div>
                </article>

                <article className="method-card spotlight-card" onPointerMove={handleSpotlightMove}>
                  <div className="method-num">03</div>
                  <div>
                    <h3 className="ds-h3">Launch &amp; Grow</h3>
                    <p>Edge deployment, live metrics, and rapid iteration.</p>
                  </div>
                </article>
              </div>

              <div className="vertical-wall gsap-reveal" aria-label="Engineering Stack">
                <div className="wall-col wall-col--up">
                  {[0, 1].map((dup) => (
                    <div key={dup} style={{ display: "contents" }} aria-hidden={dup === 1}>
                      {STACK_PILLARS_LEFT.map((pillar) => (
                        <div key={`${dup}-${pillar.title}`} className="wall-tile">
                          <strong>{pillar.title}</strong>
                          <span>{pillar.sub}</span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>

                <div className="wall-col wall-col--down">
                  {[0, 1].map((dup) => (
                    <div key={dup} style={{ display: "contents" }} aria-hidden={dup === 1}>
                      {STACK_PILLARS_RIGHT.map((pillar) => (
                        <div key={`${dup}-${pillar.title}`} className="wall-tile">
                          <strong>{pillar.title}</strong>
                          <span>{pillar.sub}</span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 05 / CONTACT */}
        <section id="contact" className="section section-alt">
          <div className="container contact-grid">
            <div className="contact-info-card gsap-reveal">
              <div className="contact-sla-banner">
                <span>Direct Principal Engineering</span>
                <span className="contact-sla-tag">&lt; 24h SLA</span>
              </div>

              <div>
                <div className="eyebrow">04 / Contact</div>
                <h2 className="ds-h2">Start a Project</h2>
                <p className="section-sub">
                  Limited quarterly slots. Tell us what you&apos;re building.
                </p>
              </div>

              <div className="contact-item">
                <span>Email</span>
                <a href={`mailto:${STUDIO_CONTACT.email}`}>{STUDIO_CONTACT.email}</a>
              </div>

              <div className="contact-item">
                <span>Phone</span>
                <a href={STUDIO_CONTACT.phoneHref}>{STUDIO_CONTACT.phone}</a>
              </div>

              <div className="contact-item">
                <span>Location</span>
                <strong>{STUDIO_CONTACT.location}</strong>
              </div>
            </div>

            <ProjectInquiryForm
              selectedScopes={selectedScopes}
              onToggleScope={toggleScope}
            />
          </div>
        </section>
      </main>

      <BlueprintDialog
        spec={activeSpec}
        onClose={() => setActiveSpec(null)}
        onSelectScope={handleSelectScopeFromDialog}
        returnFocusEl={dialogTriggerEl}
      />

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div>
              <a href="#hero" className="brand" style={{ marginBottom: 14 }}>
                <span className="brand-mark" aria-hidden="true">
                  A
                </span>
                <span className="brand-name">{STUDIO_CONTACT.brand}</span>
              </a>
              <p className="section-sub" style={{ maxWidth: "36ch" }}>
                {STUDIO_CONTACT.tagline}
              </p>
            </div>

            <div className="footer-cols">
              <div>
                <div className="footer-title">Links</div>
                <ul className="footer-list">
                  <li>
                    <a href="#hero">Home</a>
                  </li>
                  <li>
                    <a href="#services">Services</a>
                  </li>
                  <li>
                    <a href="#architecture">Work</a>
                  </li>
                  <li>
                    <a href="#method">Method</a>
                  </li>
                  <li>
                    <a href="#contact">Contact</a>
                  </li>
                </ul>
              </div>

              <div>
                <div className="footer-title">Studio</div>
                <ul className="footer-list">
                  <li>
                    <a href={`mailto:${STUDIO_CONTACT.email}`}>{STUDIO_CONTACT.email}</a>
                  </li>
                  <li>
                    <a href={STUDIO_CONTACT.phoneHref}>{STUDIO_CONTACT.phone}</a>
                  </li>
                  <li>
                    <span style={{ color: "var(--ds-color-text-8)", fontSize: 14 }}>
                      {STUDIO_CONTACT.location}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 {STUDIO_CONTACT.brand}</span>
          </div>
        </div>
      </footer>
    </MotionConfig>
  );
}
