import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { isAdmin } from "@/lib/cms/auth";

export const runtime = "nodejs";

const allowedTypes: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "video/mp4": "mp4",
  "video/webm": "webm",
  "video/quicktime": "mov",
};

export async function POST(request: NextRequest) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "Chưa chọn tệp." }, { status: 400 });

  const extension = allowedTypes[file.type];
  if (!extension) return NextResponse.json({ error: "Định dạng không hỗ trợ. Dùng JPG, PNG, WebP, AVIF, MP4 hoặc WebM." }, { status: 415 });
  const limit = file.type.startsWith("video/") ? 100 * 1024 * 1024 : 15 * 1024 * 1024;
  if (file.size <= 0 || file.size > limit) return NextResponse.json({ error: "Tệp quá lớn hoặc rỗng." }, { status: 413 });

  const directory = process.env.CMS_UPLOAD_DIR || "/data/uploads";
  await mkdir(directory, { recursive: true });
  const filename = randomUUID() + "." + extension;
  await writeFile(path.join(directory, filename), Buffer.from(await file.arrayBuffer()), { flag: "wx", mode: 0o644 });
  return NextResponse.json({ url: "/api/cms/media/" + filename });
}
