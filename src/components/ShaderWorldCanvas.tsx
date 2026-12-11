"use client";

import { useEffect, useRef } from "react";

/**
 * Lightweight high-DPI 2D canvas perspective grid reactive to pointer and scroll.
 * Renders subtle cool grey (#E2E8F0) lines at ~45% opacity with smooth radial edge fade.
 */
export function ShaderWorldCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const canvas = document.createElement("canvas");
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    container.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      container.removeChild(canvas);
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = container.clientWidth;
    let height = Math.max(container.clientHeight, 1);
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = { x: 0.55, y: 0.45 };
    let scrollProgress = 0;

    const resize = () => {
      width = container.clientWidth;
      height = Math.max(container.clientHeight, 1);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const cols = 18;
    const rows = 12;

    const projectPoint = (u: number, v: number, time: number) => {
      // Subtle perspective tilt + gentle architectural wave
      const nx = (u - 0.5) * 2;
      const ny = (v - 0.5) * 2;
      const depth = 1 + ny * 0.24;
      const wave = reducedMotion
        ? 0
        : Math.sin(nx * 2.4 + time * 0.7 + scrollProgress * 2.2) * 5 +
          Math.cos(ny * 2.8 - time * 0.55) * 4;

      const dx = u - pointer.x;
      const dy = v - pointer.y;
      const dist = Math.hypot(dx, dy);
      const ripple = reducedMotion ? 0 : Math.exp(-dist * 4.5) * 6 * Math.sin(time * 2 - dist * 10);

      const px = width * 0.5 + (nx * width * 0.56) / depth;
      const py = height * 0.52 + (ny * height * 0.54) / depth + wave + ripple;
      return { x: px, y: py, dist };
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Vertical perspective grid lines
      for (let i = 0; i <= cols; i++) {
        const u = i / cols;
        ctx.beginPath();
        for (let j = 0; j <= rows; j++) {
          const v = j / rows;
          const pt = projectPoint(u, v, time);
          if (j === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        const edgeFade = 1 - Math.abs(u - 0.5) * 1.1;
        const pointerProximity = Math.exp(-Math.abs(u - pointer.x) * 4.5) * 0.16;
        const alpha = Math.max(0.08, Math.min(0.62, (0.45 + pointerProximity) * Math.max(0.25, edgeFade)));
        ctx.strokeStyle = `rgba(226, 232, 240, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Horizontal perspective grid lines
      const scrollShift = reducedMotion ? 0 : (scrollProgress * 0.35) % (1 / rows);
      for (let j = 0; j <= rows; j++) {
        const v = Math.min(1, Math.max(0, j / rows + scrollShift));
        ctx.beginPath();
        for (let i = 0; i <= cols; i++) {
          const u = i / cols;
          const pt = projectPoint(u, v, time);
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        const edgeFade = 1 - Math.abs(v - 0.5) * 1.1;
        const pointerProximity = Math.exp(-Math.abs(v - pointer.y) * 4.5) * 0.16;
        const alpha = Math.max(0.08, Math.min(0.62, (0.45 + pointerProximity) * Math.max(0.25, edgeFade)));
        ctx.strokeStyle = `rgba(226, 232, 240, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.x = (event.clientX - rect.left) / rect.width;
      pointer.y = (event.clientY - rect.top) / rect.height;
    };

    const onScroll = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      scrollProgress = window.scrollY / maxScroll;
    };

    const onResize = () => {
      resize();
      if (reducedMotion) draw(0);
    };

    window.addEventListener("resize", onResize, { passive: true });

    let frameId = 0;
    const start = performance.now();

    if (reducedMotion) {
      draw(0);
    } else {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });

      const tick = (now: number) => {
        draw((now - start) / 1000);
        frameId = window.requestAnimationFrame(tick);
      };
      frameId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return <div ref={containerRef} className="shader-world-canvas" aria-hidden="true" />;
}
