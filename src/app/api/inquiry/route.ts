import { NextResponse } from "next/server";

interface InquiryPayload {
  orgName?: unknown;
  workEmail?: unknown;
  selectedScopes?: unknown;
  timeline?: unknown;
  projectBrief?: unknown;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let payload: InquiryPayload;
  try {
    payload = (await request.json()) as InquiryPayload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const orgName = typeof payload.orgName === "string" ? payload.orgName.trim() : "";
  const workEmail = typeof payload.workEmail === "string" ? payload.workEmail.trim() : "";
  const timeline = typeof payload.timeline === "string" ? payload.timeline.trim() : "4–6 Weeks";
  const projectBrief = typeof payload.projectBrief === "string" ? payload.projectBrief.trim() : "";
  const selectedScopes = Array.isArray(payload.selectedScopes)
    ? payload.selectedScopes.filter((item): item is string => typeof item === "string")
    : [];

  if (!orgName || !EMAIL_RE.test(workEmail) || projectBrief.length < 12) {
    return NextResponse.json(
      { error: "Provide a company name, valid work email, and brief (12+ characters)." },
      { status: 400 }
    );
  }

  const record = {
    orgName,
    workEmail,
    selectedScopes: selectedScopes.length ? selectedScopes : ["General Consultation"],
    timeline,
    projectBrief,
    receivedAt: new Date().toISOString(),
  };

  const webhookUrl = process.env.INQUIRY_WEBHOOK_URL;
  let forwarded = false;

  if (webhookUrl) {
    try {
      const upstream = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
      forwarded = upstream.ok;
    } catch {
      forwarded = false;
    }
  }

  return NextResponse.json({ ok: true, forwarded }, { status: 200 });
}
