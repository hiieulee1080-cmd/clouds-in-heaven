import { NextRequest, NextResponse } from "next/server";
import { issueSession, validCredentials } from "@/lib/cms/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function publicUrl(path: string, request: NextRequest) {
  const origin = process.env.NEXT_PUBLIC_SITE_URL || request.nextUrl.origin;
  return new URL(path, origin);
}

export async function POST(request: NextRequest) {
  const form = await request.formData().catch(() => null);
  const password = form?.get("password");
  if (typeof password !== "string" || !validCredentials(password)) {
    return NextResponse.redirect(publicUrl("/admin/editor?error=invalid", request), 303);
  }
  try {
    await issueSession();
    return NextResponse.redirect(publicUrl("/admin/editor", request), 303);
  } catch {
    return NextResponse.redirect(publicUrl("/admin/editor?error=session", request), 303);
  }
}
