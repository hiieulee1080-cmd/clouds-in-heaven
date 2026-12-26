import { NextRequest, NextResponse } from "next/server";
import { clearSession } from "@/lib/cms/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  await clearSession();
  const origin = process.env.NEXT_PUBLIC_SITE_URL || request.nextUrl.origin;
  return NextResponse.redirect(new URL("/admin/editor", origin), 303);
}
