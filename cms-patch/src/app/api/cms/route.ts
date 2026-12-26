import { NextRequest, NextResponse } from "next/server";
import { clearSession, isAdmin, issueSession, validCredentials } from "@/lib/cms/auth";
import { getDraft, getPublished, publishDraft, saveDraft, type CmsDocument } from "@/lib/cms/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function isStringRecord(value: unknown): value is Record<string, string> {
  return !!value && typeof value === "object" && !Array.isArray(value) &&
    Object.values(value).every((item) => typeof item === "string");
}

export async function GET(request: NextRequest) {
  if (request.nextUrl.searchParams.get("draft") === "1") {
    if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    return NextResponse.json(await getDraft(), { headers: { "Cache-Control": "no-store" } });
  }
  return NextResponse.json(await getPublished(), { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid request" }, { status: 400 });

  if (body.action === "login") {
    const password = typeof body.password === "string" ? body.password : "";
    if (!validCredentials(password)) return NextResponse.json({ error: "Mật khẩu không đúng." }, { status: 401 });
    try {
      await issueSession();
      return NextResponse.json({ ok: true });
    } catch {
      return NextResponse.json({ error: "Máy chủ chưa được cấu hình khóa phiên quản trị." }, { status: 503 });
    }
  }

  if (body.action === "logout") {
    await clearSession();
    return NextResponse.json({ ok: true });
  }

  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  if (body.action === "save") {
    const document = body.document as Partial<CmsDocument> | undefined;
    if (!document || !isStringRecord(document.text) || !isStringRecord(document.media)) {
      return NextResponse.json({ error: "Dữ liệu nội dung không hợp lệ." }, { status: 400 });
    }
    const safe: CmsDocument = { text: document.text, media: document.media, updatedAt: new Date().toISOString() };
    if (Object.keys(safe.text).length > 1500 || Object.keys(safe.media).length > 300 ||
        Buffer.byteLength(JSON.stringify(safe), "utf8") > 512_000) {
      return NextResponse.json({ error: "Bản nháp vượt giới hạn dung lượng." }, { status: 413 });
    }
    await saveDraft(safe);
    return NextResponse.json({ ok: true });
  }

  if (body.action === "publish") {
    await publishDraft();
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
