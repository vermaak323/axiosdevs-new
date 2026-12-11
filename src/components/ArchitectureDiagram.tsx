"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PipelineNode {
  id: string;
  stage: string;
  title: string;
  sub: string;
  deliverable: string;
  gate: string;
}

const NODES: PipelineNode[] = [
  {
    id: "strategy",
    stage: "01",
    title: "Strategy",
    sub: "Scope & roadmap",
    deliverable: "Architecture spec & sprint plan",
    gate: "Clear scope",
  },
  {
    id: "tokens",
    stage: "02",
    title: "Design",
    sub: "UI & tokens",
    deliverable: "Design system & prototypes",
    gate: "WCAG AA verified",
  },
  {
    id: "runtime",
    stage: "03",
    title: "Build",
    sub: "Web & mobile",
    deliverable: "Tested Next.js & mobile code",
    gate: "Peer-reviewed CI",
  },
  {
    id: "telemetry",
    stage: "04",
    title: "Launch",
    sub: "Speed & scale",
    deliverable: "Edge deploy & analytics",
    gate: "99+ Lighthouse & SLAs",
  },
];

/**
 * Interactive 4-stage delivery pipeline diagram.
 */
export function ArchitectureDiagram() {
  const [activeId, setActiveId] = useState<string>(NODES[0].id);
  const activeNode = NODES.find((n) => n.id === activeId) ?? NODES[0];

  return (
    <>
      <div className="diagram-panel gsap-reveal" aria-label="Delivery Pipeline Diagram">
        <div className="diagram-header">
          <h3 className="ds-h3">Delivery Pipeline</h3>
          <span className="telemetry-pill">SELECT STAGE</span>
        </div>

        <div className="diagram-pipeline">
          {NODES.map((node, idx) => (
            <div key={node.id} style={{ display: "contents" }}>
              <button
                type="button"
                className={`diagram-node ${activeId === node.id ? "is-active" : ""}`}
                onClick={() => setActiveId(node.id)}
                aria-pressed={activeId === node.id}
              >
                <span className="diagram-node-tag">{node.stage}</span>
                <h4 className="diagram-node-title">{node.title}</h4>
                <p className="diagram-node-sub">{node.sub}</p>
              </button>
              {idx < NODES.length - 1 && (
                <div className="diagram-connector" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeNode.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="diagram-detail-bar"
          >
            <span>
              <strong style={{ color: "var(--ds-color-text-1)" }}>Output: </strong>
              {activeNode.deliverable}
            </span>
            <span style={{ color: "var(--ds-color-accent)", fontWeight: 700 }}>
              {activeNode.gate}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="week1-callout gsap-reveal" aria-label="Week 1 Deliverable Output">
        <div className="week1-callout-main">
          <span className="week1-callout-label">DELIVERABLE OUTPUT (WEEK 1)</span>
          <p className="week1-callout-content">
            Technical Architecture Spec, Database ERD &amp; Milestone Sprint Plan
          </p>
        </div>
        <a href="#contact" className="week1-callout-cta">
          Book Architecture Call →
        </a>
      </div>
    </>
  );
}
