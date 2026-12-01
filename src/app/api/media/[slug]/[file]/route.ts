import { readFileSync } from "node:fs";
import { extname } from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { sanitizeSlug } from "@/lib/storage/custom-invitations";
import { resolveDataSubdir } from "@/lib/storage/data-dir";

const EXT_TO_MIME: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".m4a": "audio/mp4",
  ".aac": "audio/aac",
  ".ogg": "audio/ogg",
};

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ slug: string; file: string }> },
) {
  const { slug: rawSlug, file: rawFile } = await context.params;
  const slug = sanitizeSlug(rawSlug);
  const cleanFile = rawFile.replace(/[^a-zA-Z0-9._-]/g, "");

  if (!slug || !cleanFile || cleanFile.includes("..")) {
    return NextResponse.json({ error: "Archivo inválido" }, { status: 400 });
  }

  try {
    const data = readFileSync(resolveDataSubdir("uploads", slug, cleanFile));
    const mime =
      EXT_TO_MIME[extname(cleanFile).toLowerCase()] ??
      "application/octet-stream";
    return new NextResponse(data, {
      status: 200,
      headers: {
        "Content-Type": mime,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Recurso no encontrado" },
      { status: 404 },
    );
  }
}
