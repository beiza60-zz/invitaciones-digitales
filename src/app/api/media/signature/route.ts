import { NextRequest, NextResponse } from "next/server";
import { createCloudinaryUploadSignature } from "@/lib/media/cloudinary-server";

export async function POST(req: NextRequest) {
  let rawSlug = "general";
  try {
    const body = (await req.json()) as { slug?: string };
    if (typeof body.slug === "string" && body.slug.trim()) {
      rawSlug = body.slug;
    }
  } catch {
    // Usa carpeta general si no se envía cuerpo JSON
  }

  const signed = createCloudinaryUploadSignature(rawSlug);
  if (!signed) {
    return NextResponse.json(
      { mode: "local" as const },
      { headers: { "Cache-Control": "no-store" } },
    );
  }

  return NextResponse.json(
    { mode: "cloudinary" as const, ...signed },
    { headers: { "Cache-Control": "no-store" } },
  );
}
