import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { db, JobApplication } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import {
  validateContact,
  validateAnswers,
  WORK_AUTH_OPTIONS,
  WORK_AUTH_OTHER,
  Contact,
  AssessmentAnswers,
} from "@/lib/application-schema";

// Public. Three actions from the /apply assessment:
//   start    -> saves the contact details as soon as they are entered, returns { id }
//   progress -> saves work authorization (answered mid-flow), so an abandoned run still has it
//   complete -> saves the full answers and the matched domain
type Body =
  | { action: "start"; contact: Contact }
  | { action: "progress"; id: string; workAuthorization: string }
  | ({ action: "complete"; id: string } & AssessmentAnswers);

const SAVE_ERROR = "We could not save your details right now. Please try again later or contact us directly.";

export async function POST(req: Request) {
  let body: Body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  try {
    if (body.action === "start") {
      const details = validateContact(body.contact);
      if (Object.keys(details).length > 0) {
        return NextResponse.json({ error: "Please check your details.", details }, { status: 400 });
      }
      const now = new Date().toISOString();
      const lead: JobApplication = {
        id: `asmt-${randomUUID()}`,
        contact: {
          name: body.contact.name.trim(),
          email: body.contact.email.trim(),
          phone: body.contact.phone.trim(),
        },
        stage: "started",
        advisorLead: false,
        reviewStatus: "new",
        createdAt: now,
        updatedAt: now,
      };
      await db.createApplication(lead);
      return NextResponse.json({ id: lead.id }, { status: 201 });
    }

    if (body.action === "progress") {
      if (typeof body.id !== "string" || ![...WORK_AUTH_OPTIONS, WORK_AUTH_OTHER].includes(body.workAuthorization as never)) {
        return NextResponse.json({ error: "Invalid request." }, { status: 400 });
      }
      const ok = await db.updateApplication(body.id, {
        workAuthorization: body.workAuthorization,
        advisorLead: body.workAuthorization === WORK_AUTH_OTHER,
      });
      return ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "Not found." }, { status: 404 });
    }

    if (body.action === "complete") {
      const errors = validateAnswers(body);
      if (typeof body.id !== "string" || Object.keys(errors).length > 0) {
        return NextResponse.json({ error: "Please review your answers.", details: errors }, { status: 400 });
      }
      const ok = await db.updateApplication(body.id, {
        stage: "completed",
        experience: body.experience,
        status: body.status,
        workAuthorization: body.workAuthorization,
        advisorLead: body.workAuthorization === WORK_AUTH_OTHER,
        education: body.education,
        skills: body.skills.map((s) => s.trim()),
        matchedDomain: body.matchedDomain,
        matchPercent: body.matchPercent,
      });
      return ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "Not found." }, { status: 404 });
    }
  } catch (err) {
    // e.g. read-only filesystem on a host with no database configured
    console.error("Failed to save assessment:", err);
    return NextResponse.json({ error: SAVE_ERROR }, { status: 503 });
  }

  return NextResponse.json({ error: "Invalid request." }, { status: 400 });
}

// Admin only: list assessment leads.
export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized access." }, { status: 401 });
  }
  const applications = await db.getApplications();
  return NextResponse.json({ applications }, { headers: { "Cache-Control": "private, no-store" } });
}
