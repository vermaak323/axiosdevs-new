"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Coordinates Lenis smooth scrolling, anchor offset navigation,
 * and GSAP ScrollTrigger reveals while preserving immediate LCP hero paint.
 */
export function SmoothScrollAndGsap() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenisRef.current = lenis;

      lenis.on("scroll", ScrollTrigger.update);

      const tick = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      // Scroll progress indicator
      gsap.to(".scroll-progress", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.2,
        },
      });

      // Subtle non-blocking transform settle on hero aside (never hides H1 LCP!)
      gsap.from(".gsap-hero-aside", {
        y: 16,
        duration: 0.65,
        ease: "power2.out",
        clearProps: "transform",
      });

      // Below-the-fold section reveals
      gsap.utils.toArray<HTMLElement>(".gsap-reveal").forEach((el) => {
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        });
      });

      // Staggered card groups (excludes Framer Motion filter grids to avoid conflicts)
      gsap.utils.toArray<HTMLElement>(".gsap-stagger-group").forEach((group) => {
        const items = group.querySelectorAll(":scope > *");
        if (!items.length) return;
        gsap.from(items, {
          y: 20,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: group,
            start: "top 86%",
            once: true,
          },
        });
      });

      // Smooth Lenis anchor navigation with fixed header offset
      const handleAnchorClick = (event: MouseEvent) => {
        const target = event.target as HTMLElement | null;
        const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
        if (!anchor) return;

        const hash = anchor.getAttribute("href");
        if (!hash || hash === "#") return;

        const dest = document.querySelector<HTMLElement>(hash);
        if (!dest) return;

        event.preventDefault();
        lenis.scrollTo(dest, { offset: -94 });
      };

      const handleModalToggle = (event: Event) => {
        const detail = (event as CustomEvent<{ open: boolean }>).detail;
        if (detail?.open) {
          lenis.stop();
        } else {
          lenis.start();
        }
      };

      document.addEventListener("click", handleAnchorClick);
      window.addEventListener("axiosdevs:modal", handleModalToggle);

      return () => {
        document.removeEventListener("click", handleAnchorClick);
        window.removeEventListener("axiosdevs:modal", handleModalToggle);
        gsap.ticker.remove(tick);
        lenis.destroy();
        lenisRef.current = null;
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  return <div className="scroll-progress" aria-hidden="true" />;
}
