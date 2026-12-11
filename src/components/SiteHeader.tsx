"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_ITEMS, STUDIO_CONTACT } from "@/data/studio";

/**
 * Sticky glassmorphic navigation bar with scrollspy active state
 * and Escape-accessible mobile drawer.
 */
export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="site-header">
      <div className="container">
        <div className="header-inner">
          <a href="#hero" className="brand" aria-label={`${STUDIO_CONTACT.brand} Home`}>
            <span className="brand-mark" aria-hidden="true">
              A
            </span>
            <span className="brand-name">{STUDIO_CONTACT.brand}</span>
          </a>

          <nav className="nav-links" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={isActive ? "nav-link is-active" : "nav-link"}
                  aria-current={isActive ? "location" : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="header-actions">
            <a href="#contact" className="btn-pill">
              Book Call
            </a>
            <a href="#contact" className="btn-rect header-cta">
              Start Project →
            </a>
            <button
              ref={toggleBtnRef}
              type="button"
              className="mobile-menu-btn"
              aria-expanded={mobileOpen}
              aria-controls="mobile-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-drawer"
              className="mobile-drawer"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <nav aria-label="Mobile Navigation">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={activeSection === item.id ? "is-active" : undefined}
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <div className="mobile-drawer-actions">
                <a
                  href="#contact"
                  className="btn-pill"
                  onClick={() => setMobileOpen(false)}
                >
                  Book Call
                </a>
                <a
                  href="#contact"
                  className="btn-rect"
                  onClick={() => setMobileOpen(false)}
                >
                  Start Project →
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
