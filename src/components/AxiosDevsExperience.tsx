"use client";

import { useState } from "react";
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

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollAndGsap />
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <SiteHeader />

      <main id="main-content">
        {/* 01 / HERO WITH THREE.JS SHADER WORLD (Immediate LCP Paint) */}
        <section id="hero" className="hero">
          <ShaderWorldCanvas />
          <div className="hero-glow" aria-hidden="true" />

          <div className="container hero-grid">
            <div>
              <div className="status-badge">
                <span className="status-dot" aria-hidden="true" />
                <span>Quarterly Slots Open · Bhopal to Global</span>
              </div>

              <h1 className="ds-h1 hero-h1">
                We Craft Digital <span className="font-accent accent-word">Legacies</span> That Perform At Scale
              </h1>

              <p className="hero-subtitle">
                {STUDIO_CONTACT.tagline} {STUDIO_CONTACT.brand} builds high-performance web applications, native-grade mobile apps, and conversion-focused UI/UX systems for ambitious companies.
              </p>

              <div className="hero-ctas">
                <a href="#contact" className="btn-rect">
                  Start Journey →
                </a>
                <a href="#services" className="btn-ghost">
                  Explore Capabilities
                </a>
              </div>

              <div className="hero-stats">
                <div>
                  <div className="stat-val">
                    85<span>%</span>
                  </div>
                  <div className="stat-lbl">Client Retention Rate</div>
                </div>
                <div>
                  <div className="stat-val">
                    100<span>%</span>
                  </div>
                  <div className="stat-lbl">Bespoke Architecture</div>
                </div>
                <div>
                  <div className="stat-val">
                    Q1<span>–Q4</span>
                  </div>
                  <div className="stat-lbl">Limited Client Intake</div>
                </div>
              </div>
            </div>

            <aside className="telemetry-card gsap-hero-aside" aria-label="Studio Engineering Telemetry">
              <div className="telemetry-top">
                <span>STUDIO RUNTIME // AXIOSDEVS</span>
                <span className="telemetry-pill">ZERO TEMPLATES</span>
              </div>

              <div className="waveform-box" aria-hidden="true">
                {Array.from({ length: 10 }).map((_, idx) => (
                  <span key={idx} className="wave-bar" />
                ))}
              </div>

              <div className="telemetry-rows">
                <div className="telemetry-row">
                  <strong>Web Architecture</strong>
                  <span>Next.js · TypeScript · Edge</span>
                </div>
                <div className="telemetry-row">
                  <strong>Mobile Engineering</strong>
                  <span>React Native · Flutter</span>
                </div>
                <div className="telemetry-row">
                  <strong>Product Design</strong>
                  <span>Research · Systems · Conversion</span>
                </div>
                <div className="telemetry-row">
                  <strong>Quality Gate</strong>
                  <span>Peer Review · CI/CD · Core Web Vitals</span>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Infinite Marquee */}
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
                <span>EDGE PERFORMANCE</span>
                <span className="marquee-dot">✦</span>
                <span>DESIGN SYSTEMS</span>
                <span className="marquee-dot">✦</span>
                <span>CORE WEB VITALS</span>
                <span className="marquee-dot">✦</span>
                <span>CONVERSION UX</span>
                <span className="marquee-dot">✦</span>
              </div>
            ))}
          </div>
        </div>

        {/* 02 / CAPABILITIES WITH FRAMER MOTION TABS */}
        <section id="services" className="section">
          <div className="container">
            <div className="section-head gsap-reveal">
              <div>
                <div className="eyebrow">01 / Capabilities</div>
                <h2 className="ds-h2">
                  Built For Speed,{" "}
                  <span className="font-accent" style={{ color: "var(--ds-color-text-9)" }}>
                    Clarity
                  </span>{" "}
                  &amp; Scale
                </h2>
                <p className="section-sub">
                  Every discipline at {STUDIO_CONTACT.brand} operates as one cohesive engineering and design unit—tailored for high-growth teams.
                </p>
              </div>

              <div className="tab-bar" role="tablist" aria-label="Filter studio capabilities">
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
                    className={`service-card ${item.featured ? "service-card--featured" : ""}`}
                  >
                    <div>
                      <div className="service-top">
                        <span className="service-idx">{item.idx}</span>
                        <span className={item.badgeVariant === "soon" ? "badge-soon" : "badge-live"}>
                          {item.badge}
                        </span>
                      </div>
                      <h3 className="ds-h3" style={{ marginTop: 12 }}>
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

        {/* 03 / ARCHITECTURE DIAGRAM & BLUEPRINTS */}
        <section id="architecture" className="section section-alt">
          <div className="container">
            <div className="section-head gsap-reveal">
              <div>
                <div className="eyebrow">02 / Engineering Blueprints</div>
                <h2 className="ds-h2">Production Standards In Detail</h2>
                <p className="section-sub">
                  Inspect how {STUDIO_CONTACT.brand} structures web platforms, mobile suites, and tokenized design systems before writing a single line of deployment config.
                </p>
              </div>
              <a href="#contact" className="btn-pill">
                Book Discovery Call →
              </a>
            </div>

            <ArchitectureDiagram />

            <div className="showcase-grid gsap-stagger-group">
              {BLUEPRINTS.map((bp) => (
                <button
                  key={bp.id}
                  type="button"
                  className="showcase-card"
                  onClick={(e) => handleOpenSpec(bp, e.currentTarget)}
                  aria-label={`Inspect ${bp.title} blueprint`}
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
                    <h3 className="ds-h3">{bp.title}</h3>
                    <p>{bp.shortDesc}</p>
                    <span className="showcase-link">Inspect Blueprint →</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 04 / METHOD & SCROLLING STACK WALL */}
        <section id="method" className="section">
          <div className="container">
            <div className="section-head gsap-reveal">
              <div>
                <div className="eyebrow">03 / Delivery Method</div>
                <h2 className="ds-h2">
                  How We{" "}
                  <span className="font-accent" style={{ color: "var(--ds-color-text-9)" }}>
                    Ship
                  </span>{" "}
                  Without Compromise
                </h2>
                <p className="section-sub">
                  {STUDIO_CONTACT.brand} takes on a limited number of partners per quarter so every build moves through disciplined engineering gates.
                </p>
              </div>
            </div>

            <div className="method-layout">
              <div className="method-steps gsap-stagger-group">
                <article className="method-card">
                  <div className="method-num">01</div>
                  <div>
                    <h3 className="ds-h3">Strategy &amp; Architecture</h3>
                    <p>
                      We map system architecture, brand positioning, measurable product metrics, and a phased execution roadmap before production begins.
                    </p>
                  </div>
                </article>

                <article className="method-card">
                  <div className="method-num">02</div>
                  <div>
                    <h3 className="ds-h3">Design &amp; Engineering</h3>
                    <p>
                      Bespoke UI/UX design systems paired with clean, peer-reviewed codebases, automated testing suites, and continuous integration pipelines.
                    </p>
                  </div>
                </article>

                <article className="method-card">
                  <div className="method-num">03</div>
                  <div>
                    <h3 className="ds-h3">Launch &amp; Grow</h3>
                    <p>
                      Edge deployment followed by real-user telemetry, performance monitoring, and rapid post-launch iteration to sustain conversion growth.
                    </p>
                  </div>
                </article>
              </div>

              <div className="vertical-wall gsap-reveal" aria-label="AxiosDevs Engineering Pillars">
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

        {/* 05 / PROJECT INQUIRY & DIRECT CONTACT */}
        <section id="contact" className="section section-alt">
          <div className="container contact-grid">
            <div className="contact-info-card gsap-reveal">
              <div>
                <div className="eyebrow">04 / Start A Project</div>
                <h2 className="ds-h2">Build With {STUDIO_CONTACT.brand}</h2>
                <p className="section-sub">
                  We partner with a limited number of teams each quarter. Share your product scope and we will respond with a concrete architectural plan.
                </p>
              </div>

              <div className="contact-item">
                <span>Direct Studio Email</span>
                <a href={`mailto:${STUDIO_CONTACT.email}`}>{STUDIO_CONTACT.email}</a>
              </div>

              <div className="contact-item">
                <span>Phone / WhatsApp</span>
                <a href={STUDIO_CONTACT.phoneHref}>{STUDIO_CONTACT.phone}</a>
              </div>

              <div className="contact-item">
                <span>Studio Headquarters</span>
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
              <p className="section-sub" style={{ maxWidth: "40ch" }}>
                {STUDIO_CONTACT.tagline}
              </p>
            </div>

            <div className="footer-cols">
              <div>
                <div className="footer-title">Navigation</div>
                <ul className="footer-list">
                  <li>
                    <a href="#hero">Home</a>
                  </li>
                  <li>
                    <a href="#services">Capabilities</a>
                  </li>
                  <li>
                    <a href="#architecture">Blueprints</a>
                  </li>
                  <li>
                    <a href="#method">Method</a>
                  </li>
                  <li>
                    <a href="#contact">Start Project</a>
                  </li>
                </ul>
              </div>

              <div>
                <div className="footer-title">Studio Desk</div>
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
            <span>© 2026 {STUDIO_CONTACT.brand}. All rights reserved.</span>
            <span>Built with Next.js, GSAP ScrollTrigger, Three.js &amp; Motion.</span>
          </div>
        </div>
      </footer>
    </MotionConfig>
  );
}
