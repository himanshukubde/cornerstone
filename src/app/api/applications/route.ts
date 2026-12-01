import { NextResponse } from "next/server";
import { db, JobApplication } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { validateApplication, WORK_AUTH_OTHER, ApplicationPayload } from "@/lib/application-schema";

// Public: applicants submit the multi-step form.
export async function POST(req: Request) {
  let body: Partial<ApplicationPayload>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const errors = validateApplication(body);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: "Validation failed. Please review your answers.", details: errors }, { status: 400 });
  }
  const p = body as ApplicationPayload;

  const application: JobApplication = {
    id: `app-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    ...(p.job ? { job: { id: p.job.id.trim(), title: p.job.title.trim() } } : {}),
    experience: p.experience,
    status: p.status,
    workAuthorization: p.workAuthorization,
    advisorLead: p.workAuthorization === WORK_AUTH_OTHER,
    education: {
      level: p.education.level,
      field: p.education.field.trim(),
      university: p.education.university.trim(),
      graduationYear: p.education.graduationYear.trim(),
      country: p.education.country.trim(),
    },
    skills: p.skills.map((s) => s.trim()),
    contact: { fullName: p.contact.fullName.trim(), email: p.contact.email.trim(), phone: p.contact.phone.trim() },
    resume: {
      fileName: p.resume.fileName.trim(),
      mimeType: p.resume.mimeType,
      sizeBytes: p.resume.sizeBytes,
      contentBase64: p.resume.contentBase64,
    },
    reviewStatus: "new",
    createdAt: new Date().toISOString(),
  };

  try {
    await db.createApplication(application);
  } catch (err) {
    // e.g. read-only filesystem on a host with no database configured
    console.error("Failed to save application:", err);
    return NextResponse.json(
      { error: "We could not save your application right now. Please try again later or contact us directly." },
      { status: 503 }
    );
  }

  return NextResponse.json({ message: "Application received.", id: application.id }, { status: 201 });
}

// Admin only: list applications (resume contents are never included), or download one resume.
export async function GET(req: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized access." }, { status: 401 });
  }
  const { searchParams } = new URL(req.url);
  const resumeId = searchParams.get("resume");
  const all = await db.getApplications();

  if (resumeId) {
    const found = all.find((a) => a.id === resumeId);
    if (!found) return NextResponse.json({ error: "Not found." }, { status: 404 });
    const safeName = found.resume.fileName.replace(/[^\w.\- ]/g, "_");
    return new NextResponse(Buffer.from(found.resume.contentBase64, "base64"), {
      headers: {
        "Content-Type": found.resume.mimeType || "application/octet-stream",
        "Content-Disposition": `attachment; filename="${safeName}"`,
        "Cache-Control": "private, no-store",
      },
    });
  }

  const applications = all.map((a) => ({ ...a, resume: { ...a.resume, contentBase64: undefined } }));
  return NextResponse.json({ applications }, { headers: { "Cache-Control": "private, no-store" } });
}
