import { NextRequest, NextResponse } from "next/server";
import {
  appendGuestPhotos,
  appendGuestRsvp,
  appendGuestSong,
  readInvitationGuestRecords,
} from "@/lib/storage/guest-records";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ slug: string }> },
) {
  const { slug } = await context.params;
  const records = await readInvitationGuestRecords(slug);
  if (!records) {
    return NextResponse.json({ error: "Slug inválido" }, { status: 400 });
  }
  return NextResponse.json(records, {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> },
) {
  const { slug } = await context.params;
  let body: {
    tipo?: string;
    nombre?: string;
    asiste?: "si" | "no";
    pases?: number;
    notas?: string;
    cancion?: string;
    artista?: string;
    invitado?: string;
    fotos?: {
      nombreArchivo: string;
      tamanoBytes: number;
      url?: string;
      estado?: string;
    }[];
  };

  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json(
      { error: "Cuerpo JSON inválido" },
      { status: 400 },
    );
  }

  if (body.tipo === "rsvp") {
    if (!body.nombre || body.nombre.trim().length < 2) {
      return NextResponse.json(
        { error: "Nombre obligatorio para RSVP" },
        { status: 400 },
      );
    }
    const updated = await appendGuestRsvp(slug, {
      nombre: body.nombre,
      asiste: body.asiste === "no" ? "no" : "si",
      pases: Number(body.pases) || 1,
      notas: body.notas,
    });
    if (!updated) {
      return NextResponse.json({ error: "Slug inválido" }, { status: 400 });
    }
    return NextResponse.json(updated, { status: 201 });
  }

  if (body.tipo === "cancion") {
    if (!body.cancion || body.cancion.trim().length < 2) {
      return NextResponse.json(
        { error: "El nombre de la música es obligatorio" },
        { status: 400 },
      );
    }
    const updated = await appendGuestSong(slug, {
      cancion: body.cancion,
      artista: body.artista,
      invitado: body.invitado,
    });
    if (!updated) {
      return NextResponse.json({ error: "Slug inválido" }, { status: 400 });
    }
    return NextResponse.json(updated, { status: 201 });
  }

  if (body.tipo === "foto") {
    if (!Array.isArray(body.fotos) || body.fotos.length === 0) {
      return NextResponse.json(
        { error: "No hay fotos para registrar" },
        { status: 400 },
      );
    }
    const updated = await appendGuestPhotos(slug, body.fotos);
    if (!updated) {
      return NextResponse.json({ error: "Slug inválido" }, { status: 400 });
    }
    return NextResponse.json(updated, { status: 201 });
  }

  return NextResponse.json(
    { error: "Tipo de registro no soportado" },
    { status: 400 },
  );
}
