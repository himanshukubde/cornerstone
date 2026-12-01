import type { ApplicationPayload } from "@/lib/application-schema";

// Draws a clean summary of the submitted application on a canvas and returns a PNG data URL.
// Runs entirely in the applicant's browser: nothing is uploaded, so it is not exposed publicly.

const NAVY = "#1A237E";
const INK = "#0F172A";
const MUTED = "#64748B";
const LINE = "#E2E8F0";
const PANEL = "#F8FAFC";

function formatBytes(n: number): string {
  return n >= 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(2)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`;
}

export async function renderApplicationImage(
  data: ApplicationPayload,
  ref: { id: string; submittedAt: string; advisorLead: boolean }
): Promise<string> {
  try {
    await document.fonts?.load("600 16px Poppins");
    await document.fonts?.load("400 16px Poppins");
  } catch {
    /* fall back to sans-serif */
  }
  const FONT = 'Poppins, "Segoe UI", Arial, sans-serif';
  const W = 1000;
  const PAD = 56;
  const scale = 2; // crisp on high-DPI screens

  // Pass 1 measures the height, pass 2 draws.
  const measure = document.createElement("canvas").getContext("2d")!;
  const draw = (ctx: CanvasRenderingContext2D | null) => {
    let y = 0;
    const c = ctx;
    const wrap = (text: string, x: number, maxW: number, lh: number, font: string, color: string) => {
      if (c) { c.font = font; c.fillStyle = color; }
      const m = ctx ?? measure;
      m.font = font;
      const words = text.split(/\s+/);
      let line = "";
      let rows = 0;
      for (const w of words) {
        const test = line ? `${line} ${w}` : w;
        if (m.measureText(test).width > maxW && line) {
          c?.fillText(line, x, y + rows * lh);
          line = w; rows++;
        } else line = test;
      }
      c?.fillText(line, x, y + rows * lh);
      return (rows + 1) * lh;
    };

    // Header band
    if (c) { c.fillStyle = NAVY; c.fillRect(0, 0, W, 120); }
    if (c) { c.fillStyle = "#FFFFFF"; c.font = `700 26px ${FONT}`; c.fillText("CORNERSTONE", PAD, 56); c.font = `400 15px ${FONT}`; c.fillText("Job application summary", PAD, 88); }
    if (c) { c.textAlign = "right"; c.font = `400 13px ${FONT}`; c.fillText(`Reference: ${ref.id}`, W - PAD, 56); c.fillText(`Submitted: ${ref.submittedAt}`, W - PAD, 80); c.textAlign = "left"; }
    y = 120 + 44;

    const section = (title: string) => {
      if (c) { c.fillStyle = NAVY; c.font = `700 13px ${FONT}`; c.fillText(title.toUpperCase(), PAD, y); c.fillStyle = LINE; c.fillRect(PAD, y + 10, W - PAD * 2, 1); }
      y += 36;
    };
    const row = (label: string, value: string) => {
      if (c) { c.fillStyle = MUTED; c.font = `400 14px ${FONT}`; c.fillText(label, PAD, y); }
      const h = wrap(value || "—", PAD + 210, W - PAD * 2 - 210, 22, `600 15px ${FONT}`, INK);
      y += Math.max(h, 22) + 10;
    };

    if (data.job) {
      section("Position");
      row("Applying for", `${data.job.title} (${data.job.id})`);
      y += 14;
    }

    section("Personal details");
    row("Full name", data.contact.fullName);
    row("Email", data.contact.email);
    row("Phone", data.contact.phone);
    y += 14;

    section("Professional information");
    row("Experience", data.experience);
    row("Current status", data.status);
    row("Work authorization", data.workAuthorization + (ref.advisorLead ? "  (flagged: advisor follow-up)" : ""));
    y += 14;

    section("Education");
    row("Highest education", data.education.level);
    row("Field of study", data.education.field);
    row("University", data.education.university);
    row("Graduation year", data.education.graduationYear);
    row("Country", data.education.country);
    y += 14;

    section("Top skills");
    let x = PAD;
    const chipH = 34;
    for (const s of data.skills) {
      const m = ctx ?? measure;
      m.font = `600 14px ${FONT}`;
      const cw = m.measureText(s).width + 28;
      if (x + cw > W - PAD) { x = PAD; y += chipH + 10; }
      if (c) {
        c.fillStyle = NAVY; c.beginPath(); c.roundRect(x, y - 22, cw, chipH, 6); c.fill();
        c.fillStyle = "#FFFFFF"; c.font = `600 14px ${FONT}`; c.fillText(s, x + 14, y);
      }
      x += cw + 10;
    }
    y += chipH + 24;

    section("Resume");
    row("File name", data.resume.fileName);
    row("File type", data.resume.fileName.split(".").pop()?.toUpperCase() ?? data.resume.mimeType);
    row("File size", formatBytes(data.resume.sizeBytes));
    y += 10;

    // Footer
    if (c) { c.fillStyle = PANEL; c.fillRect(0, y, W, 64); c.fillStyle = MUTED; c.font = `400 12px ${FONT}`; c.fillText("Confidential. Generated on your device after submission; it was not uploaded or shared.", PAD, y + 38); }
    return y + 64;
  };

  const height = draw(null);
  const canvas = document.createElement("canvas");
  canvas.width = W * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext("2d")!;
  ctx.scale(scale, scale);
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, W, height);
  ctx.textBaseline = "alphabetic";
  draw(ctx);
  return canvas.toDataURL("image/png");
}
