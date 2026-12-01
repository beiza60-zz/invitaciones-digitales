import { NextRequest, NextResponse } from "next/server";
import { requireAdminApiAccess } from "@/lib/security/admin-auth";
import {
  listCustomInvitations,
  saveCustomInvitation,
} from "@/lib/storage/custom-invitations";
import type { InvitationContentData } from "@/types/domain";

export async function GET() {
  const denied = await requireAdminApiAccess();
  if (denied) return denied;

  const items = await listCustomInvitations();
  return NextResponse.json(items, {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(req: NextRequest) {
  const denied = await requireAdminApiAccess();
  if (denied) return denied;
  let body: {
    slug?: string;
    plantillaBaseSlug?: string;
    clienteNombre?: string;
    clienteTelefono?: string;
    notasPedido?: string;
    contenido?: InvitationContentData;
  };

  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json(
      { error: "Cuerpo JSON inválido" },
      { status: 400 },
    );
  }

  if (
    !body.slug ||
    !body.clienteNombre ||
    !body.clienteTelefono ||
    !body.contenido
  ) {
    return NextResponse.json(
      {
        error:
          "Faltan datos requeridos: enlace (slug), nombre de clienta, teléfono y contenido.",
      },
      { status: 400 },
    );
  }

  const saved = await saveCustomInvitation({
    slug: body.slug,
    plantillaBaseSlug: body.plantillaBaseSlug ?? body.contenido.productoSlug,
    clienteNombre: body.clienteNombre,
    clienteTelefono: body.clienteTelefono,
    notasPedido: body.notasPedido,
    contenido: body.contenido,
  });

  if (!saved.ok) {
    return NextResponse.json({ error: saved.error }, { status: 400 });
  }

  return NextResponse.json(saved.record, { status: 201 });
}
