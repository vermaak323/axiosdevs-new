"use client";

import { FormEvent, useRef, useState } from "react";
import { STUDIO_CONTACT } from "@/data/studio";

interface ProjectInquiryFormProps {
  selectedScopes: string[];
  onToggleScope: (scope: string) => void;
}

interface FieldErrors {
  org?: string;
  email?: string;
  brief?: string;
}

const SCOPES = [
  "Web Development",
  "Mobile Apps",
  "UI/UX Design",
  "Digital Marketing Waitlist",
] as const;

const TIMELINES = ["4–6 Weeks", "2–3 Months", "Quarterly Retainer"] as const;

/**
 * Validated studio project inquiry form with field-level feedback,
 * mailto handoff, and clipboard brief copy.
 */
export function ProjectInquiryForm({
  selectedScopes,
  onToggleScope,
}: ProjectInquiryFormProps) {
  const [timeline, setTimeline] = useState<string>("4–6 Weeks");
  const [orgName, setOrgName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [projectBrief, setProjectBrief] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formStatus, setFormStatus] = useState("");
  const [copied, setCopied] = useState(false);

  const orgRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const briefRef = useRef<HTMLTextAreaElement>(null);

  const validate = (): FieldErrors => {
    const nextErrors: FieldErrors = {};
    if (!orgName.trim()) {
      nextErrors.org = "Enter your company or organisation name.";
    }
    if (!workEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail.trim())) {
      nextErrors.email = "Enter a valid work email address.";
    }
    if (!projectBrief.trim() || projectBrief.trim().length < 12) {
      nextErrors.brief = "Share at least a brief sentence about your goals.";
    }
    return nextErrors;
  };

  const focusFirstError = (nextErrors: FieldErrors) => {
    if (nextErrors.org) orgRef.current?.focus();
    else if (nextErrors.email) emailRef.current?.focus();
    else if (nextErrors.brief) briefRef.current?.focus();
  };

  const buildBriefText = () =>
    [
      `Organisation: ${orgName.trim()}`,
      `Work Email: ${workEmail.trim()}`,
      `Scope: ${selectedScopes.length ? selectedScopes.join(", ") : "General Consultation"}`,
      `Target Timeline: ${timeline}`,
      "",
      "Project Brief:",
      projectBrief.trim(),
    ].join("\n");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setFormStatus("Please resolve the highlighted fields below.");
      focusFirstError(nextErrors);
      return;
    }

    const subject = encodeURIComponent(`${STUDIO_CONTACT.brand} Project Inquiry — ${orgName.trim()}`);
    const body = encodeURIComponent(buildBriefText());
    setFormStatus(`Opening your email client to send brief to ${STUDIO_CONTACT.email}.`);
    window.location.href = `mailto:${STUDIO_CONTACT.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyBrief = async () => {
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setFormStatus("Complete the highlighted fields before copying your brief.");
      focusFirstError(nextErrors);
      return;
    }

    const text = `To: ${STUDIO_CONTACT.email}\nSubject: ${STUDIO_CONTACT.brand} Project Inquiry — ${orgName.trim()}\n\n${buildBriefText()}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setFormStatus("Formatted project brief copied to clipboard.");
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setFormStatus(
        `Clipboard unavailable — click Dispatch Project Brief or email ${STUDIO_CONTACT.email}.`
      );
    }
  };

  return (
    <form className="inquiry-form gsap-reveal" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <span className="form-label">1. Select Scope</span>
        <div className="pill-select-group" role="group" aria-label="Select project scope">
          {SCOPES.map((scope) => (
            <label key={scope} className="pill-check">
              <input
                type="checkbox"
                checked={selectedScopes.includes(scope)}
                onChange={() => onToggleScope(scope)}
              />
              <span>{scope === "Digital Marketing Waitlist" ? "Marketing Waitlist" : scope}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="form-group">
        <span className="form-label">2. Target Timeline</span>
        <div className="pill-select-group" role="radiogroup" aria-label="Select target timeline">
          {TIMELINES.map((item) => (
            <label key={item} className="pill-check">
              <input
                type="radio"
                name="timeline"
                checked={timeline === item}
                onChange={() => setTimeline(item)}
              />
              <span>{item}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="input-grid">
        <div className="field">
          <label htmlFor="org-name">Company / Organisation *</label>
          <input
            ref={orgRef}
            id="org-name"
            className={`ds-input ${errors.org ? "is-invalid" : ""}`}
            type="text"
            required
            aria-invalid={Boolean(errors.org)}
            aria-describedby={errors.org ? "org-error" : undefined}
            placeholder="e.g. Vertex Labs"
            value={orgName}
            onChange={(e) => {
              setOrgName(e.target.value);
              if (errors.org) setErrors((prev) => ({ ...prev, org: undefined }));
            }}
          />
          {errors.org && (
            <span id="org-error" className="field-error">
              {errors.org}
            </span>
          )}
        </div>

        <div className="field">
          <label htmlFor="work-email">Work Email *</label>
          <input
            ref={emailRef}
            id="work-email"
            className={`ds-input ${errors.email ? "is-invalid" : ""}`}
            type="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            placeholder="hello@company.com"
            value={workEmail}
            onChange={(e) => {
              setWorkEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
          />
          {errors.email && (
            <span id="email-error" className="field-error">
              {errors.email}
            </span>
          )}
        </div>

        <div className="field field--full">
          <label htmlFor="project-brief">Project Brief &amp; Goals *</label>
          <textarea
            ref={briefRef}
            id="project-brief"
            className={`ds-input ${errors.brief ? "is-invalid" : ""}`}
            rows={4}
            required
            aria-invalid={Boolean(errors.brief)}
            aria-describedby={errors.brief ? "brief-error" : undefined}
            placeholder="Describe what you are building, target platform, and key milestones."
            value={projectBrief}
            onChange={(e) => {
              setProjectBrief(e.target.value);
              if (errors.brief) setErrors((prev) => ({ ...prev, brief: undefined }));
            }}
          />
          {errors.brief && (
            <span id="brief-error" className="field-error">
              {errors.brief}
            </span>
          )}
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-rect">
          Dispatch Project Brief →
        </button>
        <button type="button" className="btn-ghost" onClick={handleCopyBrief}>
          {copied ? "Copied Brief ✓" : "Copy Formatted Brief"}
        </button>
      </div>

      <p className="form-status" role="status" aria-live="polite">
        {formStatus}
      </p>
    </form>
  );
}
