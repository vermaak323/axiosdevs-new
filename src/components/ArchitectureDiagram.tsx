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
    stage: "01 / ARCHITECTURE",
    title: "System Mapping",
    sub: "Domain model, IA & milestones",
    deliverable: "Technical blueprint, conversion flows & phased delivery roadmap",
    gate: "Zero ambiguous requirements before Sprint 01",
  },
  {
    id: "tokens",
    stage: "02 / DESIGN SYSTEM",
    title: "Tokenized UI",
    sub: "Color, type & motion primitives",
    deliverable: "WCAG-audited component specs, typography scale & motion curves",
    gate: "100% design-to-code token parity",
  },
  {
    id: "runtime",
    stage: "03 / ENGINEERING",
    title: "Edge & Native",
    sub: "Next.js, React Native & Flutter",
    deliverable: "Strict TypeScript modules, edge caching & 60fps mobile interactions",
    gate: "Peer-reviewed PRs & automated CI checks",
  },
  {
    id: "telemetry",
    stage: "04 / SCALE",
    title: "Live Telemetry",
    sub: "Core Web Vitals & iteration",
    deliverable: "Real-user monitoring, funnel diagnostics & continuous optimization",
    gate: "Sub-second LCP & 85% studio retention benchmark",
  },
];

/**
 * Interactive system architecture pipeline diagram with animated data-flow rails.
 */
export function ArchitectureDiagram() {
  const [activeId, setActiveId] = useState<string>(NODES[0].id);
  const activeNode = NODES.find((n) => n.id === activeId) ?? NODES[0];

  return (
    <div className="diagram-panel gsap-reveal" aria-label="AxiosDevs System Architecture Diagram">
      <div className="diagram-header">
        <div>
          <span className="eyebrow" style={{ marginBottom: 4 }}>
            Interactive System Diagram
          </span>
          <h3 className="ds-h3">End-to-End Delivery Pipeline</h3>
        </div>
        <span className="telemetry-pill">SELECT NODE TO INSPECT</span>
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
          <span style={{ color: "var(--ds-color-text-9)", fontWeight: 700 }}>
            Gate: {activeNode.gate}
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
