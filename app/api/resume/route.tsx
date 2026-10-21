import { readFile } from "node:fs/promises";
import path from "node:path";

import { profile } from "@/lib/site-content";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

// Serves the designed, hand-reviewed resume PDF (assets/Julio-Jimenez-Resume.pdf).
// The previous @react-pdf version lives in lib/resume-document.tsx.
export async function GET() {
  const buffer = await readFile(
    path.join(process.cwd(), "assets", "Julio-Jimenez-Resume.pdf"),
  );
  const filename = `${profile.fullName.replace(/\s+/g, "-")}-Resume.pdf`;

  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store, max-age=0",
    },
  });
}
