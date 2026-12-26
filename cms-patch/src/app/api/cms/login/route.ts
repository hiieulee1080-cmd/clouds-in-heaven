import { NextRequest, NextResponse } from "next/server";
import { issueSession, validCredentials } from "@/lib/cms/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const form = await request.formData().catch(() => null);
  const password = form?.get("password");
  if (typeof password !== "string" || !validCredentials(password)) {
    return NextResponse.redirect(new URL("/admin/editor?error=invalid", request.url), 303);
  }
  try {
    await issueSession();
    return NextResponse.redirect(new URL("/admin/editor", request.url), 303);
  } catch {
    return NextResponse.redirect(new URL("/admin/editor?error=session", request.url), 303);
  }
}
