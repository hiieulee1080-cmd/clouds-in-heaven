import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
const contentTypes: Record<string, string> = {
  jpg: "image/jpeg", png: "image/png", webp: "image/webp", avif: "image/avif",
  mp4: "video/mp4", webm: "video/webm", mov: "video/quicktime",
};

export async function GET(_request: NextRequest, context: { params: Promise<{ name: string }> }) {
  const { name } = await context.params;
  if (!/^[a-f0-9-]+\.(jpg|png|webp|avif|mp4|webm|mov)$/.test(name)) {
    return new NextResponse("Not found", { status: 404 });
  }
  try {
    const extension = name.split(".").pop() || "";
    const file = await readFile(path.join(process.env.CMS_UPLOAD_DIR || "/data/uploads", name));
    return new NextResponse(new Uint8Array(file), {
      headers: {
        "Content-Type": contentTypes[extension],
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
