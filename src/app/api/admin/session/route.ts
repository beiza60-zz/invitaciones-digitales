import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  createAdminSessionToken,
  isAdminAuthorizedRequest,
  isAdminPasswordConfigured,
  verifyAdminPassword,
} from "@/lib/security/admin-auth";

export async function GET() {
  return NextResponse.json(
    {
      protected: isAdminPasswordConfigured(),
      authenticated: await isAdminAuthorizedRequest(),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(req: NextRequest) {
  let body: { password?: string };
  try {
    body = (await req.json()) as { password?: string };
  } catch {
    return NextResponse.json({ error: "Solicitud inválida" }, { status: 400 });
  }

  if (!verifyAdminPassword(String(body.password ?? ""))) {
    return NextResponse.json(
      { error: "Contraseña de administración incorrecta." },
      { status: 401 },
    );
  }

  const res = NextResponse.json({ ok: true });
  if (isAdminPasswordConfigured()) {
    res.cookies.set(ADMIN_SESSION_COOKIE, createAdminSessionToken(), {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
  }
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return res;
}
