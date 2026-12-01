import { mkdirSync, writeFileSync } from "node:fs";
import { extname, join } from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { sanitizeSlug } from "@/lib/storage/custom-invitations";
import { resolveDataSubdir } from "@/lib/storage/data-dir";

const MAX_UPLOAD_BYTES = 20 * 1024 * 1024; // 20 MB

const MIME_TO_EXT: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
  "audio/mpeg": ".mp3",
  "audio/mp3": ".mp3",
  "audio/wav": ".wav",
  "audio/wave": ".wav",
  "audio/x-wav": ".wav",
  "audio/mp4": ".m4a",
  "audio/aac": ".aac",
  "audio/ogg": ".ogg",
};

export async function POST(req: NextRequest) {
  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json(
      { error: "Solicitud multipart inválida" },
      { status: 400 },
    );
  }

  const rawSlug = String(formData.get("slug") ?? "general");
  const slug = sanitizeSlug(rawSlug) ?? "general";
  const file = formData.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Archivo no recibido" }, { status: 400 });
  }
  if (file.size <= 0 || file.size > MAX_UPLOAD_BYTES) {
    return NextResponse.json(
      { error: "El archivo está vacío o supera el límite de 20 MB" },
      { status: 400 },
    );
  }

  const extFromName = extname(file.name)
    .toLowerCase()
    .replace(/[^a-z0-9.]/g, "");
  const ext = extFromName || MIME_TO_EXT[file.type] || ".bin";
  const safeBase = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}${ext}`;

  const targetDir = resolveDataSubdir("uploads", slug);
  mkdirSync(targetDir, { recursive: true });

  const buffer = Buffer.from(await file.arrayBuffer());
  writeFileSync(join(targetDir, safeBase), buffer);

  return NextResponse.json({
    url: `/api/media/${encodeURIComponent(slug)}/${encodeURIComponent(safeBase)}`,
    fileName: file.name,
    bytes: file.size,
  });
}
