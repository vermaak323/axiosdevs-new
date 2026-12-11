"use client";

import { useEffect, useRef } from "react";
import { BlueprintSpec } from "@/data/studio";

interface BlueprintDialogProps {
  spec: BlueprintSpec | null;
  onClose: () => void;
  onSelectScope: (scopeValue: string) => void;
  returnFocusEl: HTMLElement | null;
}

/**
 * Native modal specification dialog with accessible focus restoration.
 */
export function BlueprintDialog({
  spec,
  onClose,
  onSelectScope,
  returnFocusEl,
}: BlueprintDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (spec && !dialog.open) {
      dialog.showModal();
      window.dispatchEvent(new CustomEvent("axiosdevs:modal", { detail: { open: true } }));
    } else if (!spec && dialog.open) {
      dialog.close();
      window.dispatchEvent(new CustomEvent("axiosdevs:modal", { detail: { open: false } }));
      returnFocusEl?.focus();
    }
  }, [spec, returnFocusEl]);

  return (
    <dialog
      ref={dialogRef}
      className="spec-dialog"
      aria-labelledby="spec-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      {spec && (
        <div className="dialog-inner">
          <div className="dialog-head">
            <span className="eyebrow" style={{ margin: 0 }}>
              {spec.eyebrow}
            </span>
            <button
              type="button"
              className="btn-pill"
              onClick={onClose}
              aria-label="Close specification dialog"
            >
              Close ✕
            </button>
          </div>

          <h3 id="spec-dialog-title" className="ds-h2" style={{ marginBottom: 14 }}>
            {spec.title}
          </h3>

          <div className="dialog-media">
            <img src={spec.img} width={1200} height={900} alt={spec.alt} decoding="async" />
          </div>

          <p style={{ margin: 0, color: "var(--ds-color-text-2)" }}>{spec.summary}</p>

          <dl className="dialog-meta">
            <div>
              <dt>Core Stack</dt>
              <dd>{spec.stack}</dd>
            </div>
            <div>
              <dt>Engineering Gate</dt>
              <dd>{spec.gate}</dd>
            </div>
            <div>
              <dt>Delivery Cadence</dt>
              <dd>{spec.cadence}</dd>
            </div>
          </dl>

          <div className="dialog-actions">
            <a
              href="#contact"
              className="btn-rect"
              onClick={() => {
                onSelectScope(spec.scopeValue);
                onClose();
              }}
            >
              Select This Scope →
            </a>
            <button type="button" className="btn-ghost" onClick={onClose}>
              Done
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
