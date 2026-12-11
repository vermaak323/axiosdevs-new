"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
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
  "Marketing",
  "3D / Interactive",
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
  const [submitting, setSubmitting] = useState(false);
  const [mailtoHref, setMailtoHref] = useState("");
  const [copied, setCopied] = useState(false);

  const orgRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const briefRef = useRef<HTMLTextAreaElement>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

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
      `Company: ${orgName.trim() || "Not specified"}`,
      `Email: ${workEmail.trim() || "Not specified"}`,
      `Scope: ${selectedScopes.length ? selectedScopes.join(", ") : "General Consultation"}`,
      `Timeline: ${timeline}`,
      "",
      "Project Brief:",
      projectBrief.trim() || "Not specified",
    ].join("\n");

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setMailtoHref("");
      setFormStatus("Please resolve the highlighted fields below.");
      focusFirstError(nextErrors);
      return;
    }

    const subject = encodeURIComponent(`${STUDIO_CONTACT.brand} Project Inquiry — ${orgName.trim()}`);
    const body = encodeURIComponent(buildBriefText());
    const fallbackMailto = `mailto:${STUDIO_CONTACT.email}?subject=${subject}&body=${body}`;
    setMailtoHref(fallbackMailto);
    setSubmitting(true);
    setFormStatus("Submitting project brief...");

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orgName: orgName.trim(),
          workEmail: workEmail.trim(),
          selectedScopes,
          timeline,
          projectBrief: projectBrief.trim(),
        }),
      });

      if (!res.ok) {
        throw new Error("Inquiry endpoint returned non-OK status");
      }

      setFormStatus(
        `Brief received for ${orgName.trim()}. We will reply to ${workEmail.trim()} within 1 business day.`
      );
    } catch {
      setFormStatus(
        `Could not reach inquiry endpoint — open your email client or copy your brief.`
      );
      window.location.href = fallbackMailto;
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyBrief = async () => {
    const formatted = [
      `To: ${STUDIO_CONTACT.email}`,
      `Subject: ${STUDIO_CONTACT.brand} Project Inquiry${orgName.trim() ? ` — ${orgName.trim()}` : ""}`,
      "",
      buildBriefText(),
    ].join("\n");

    const triggerCopiedState = () => {
      setCopied(true);
      setFormStatus("Formatted project brief copied to clipboard.");
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2400);
    };

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(formatted);
        triggerCopiedState();
        return;
      }
    } catch {
      // Fall through to execCommand fallback
    }

    try {
      const textarea = document.createElement("textarea");
      textarea.value = formatted;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(textarea);
      if (ok) {
        triggerCopiedState();
        return;
      }
    } catch {
      // Ignore and show fallback message
    }

    setFormStatus(
      `Clipboard unavailable — click Send Brief or email ${STUDIO_CONTACT.email}.`
    );
  };

  return (
    <form className="inquiry-form gsap-reveal" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <span className="form-label">Scope</span>
        <div className="pill-select-group" role="group" aria-label="Select project scope">
          {SCOPES.map((scope) => (
            <label key={scope} className="pill-check">
              <input
                type="checkbox"
                checked={selectedScopes.includes(scope)}
                onChange={() => onToggleScope(scope)}
              />
              <span>{scope}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="form-group">
        <span className="form-label">Timeline</span>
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
          <label htmlFor="org-name">Company *</label>
          <input
            ref={orgRef}
            id="org-name"
            className={`ds-input ${errors.org ? "is-invalid" : ""}`}
            type="text"
            required
            aria-invalid={Boolean(errors.org)}
            aria-describedby={errors.org ? "org-error" : undefined}
            placeholder="Vertex Labs"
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
          <label htmlFor="work-email">Email *</label>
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
          <label htmlFor="project-brief">Brief *</label>
          <textarea
            ref={briefRef}
            id="project-brief"
            className={`ds-input ${errors.brief ? "is-invalid" : ""}`}
            rows={3}
            required
            aria-invalid={Boolean(errors.brief)}
            aria-describedby={errors.brief ? "brief-error" : undefined}
            placeholder="What are you building?"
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
        <button type="submit" className="btn-rect" disabled={submitting}>
          {submitting ? "Sending..." : "Send Brief →"}
        </button>
        <button type="button" className="btn-ghost" onClick={handleCopyBrief}>
          {copied ? "Copied!" : "Copy Formatted Brief"}
        </button>
      </div>

      <p className="form-status" role="status" aria-live="polite">
        {formStatus}
        {mailtoHref && (
          <a href={mailtoHref} className="form-status-link">
            Open in Email App →
          </a>
        )}
      </p>
    </form>
  );
}
