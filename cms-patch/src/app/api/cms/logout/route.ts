import { NextRequest, NextResponse } from "next/server";
import { clearSession } from "@/lib/cms/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  await clearSession();
  return NextResponse.redirect(new URL("/admin/editor", request.url), 303);
}
