import { NextRequest, NextResponse } from "next/server";
import { requireAdminApiAccess } from "@/lib/security/admin-auth";
import {
  deleteCustomInvitation,
  readCustomInvitationBySlug,
} from "@/lib/storage/custom-invitations";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ slug: string }> },
) {
  const denied = await requireAdminApiAccess();
  if (denied) return denied;

  const { slug } = await context.params;
  const item = await readCustomInvitationBySlug(slug);
  if (!item) {
    return NextResponse.json(
      { error: "Invitación no encontrada" },
      { status: 404 },
    );
  }
  return NextResponse.json(item, { headers: { "Cache-Control": "no-store" } });
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ slug: string }> },
) {
  const denied = await requireAdminApiAccess();
  if (denied) return denied;
  const { slug } = await context.params;
  const deleted = await deleteCustomInvitation(slug);
  if (!deleted) {
    return NextResponse.json({ error: "No se pudo eliminar" }, { status: 400 });
  }
  return NextResponse.json({ ok: true });
}
