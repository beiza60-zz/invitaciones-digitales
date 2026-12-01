import { NextResponse } from "next/server";
import { getCloudinaryStatus } from "@/lib/media/cloudinary-server";
import { isAdminPasswordConfigured } from "@/lib/security/admin-auth";
import { isPostgresConfigured } from "@/lib/storage/postgres";

export async function GET() {
  const cloudinary = getCloudinaryStatus();
  return NextResponse.json(
    {
      environment: cloudinary.vercelEnv,
      cloudinaryConfigured: cloudinary.configured,
      cloudinaryMissing: cloudinary.missing,
      postgresConfigured: isPostgresConfigured(),
      adminProtected: isAdminPasswordConfigured(),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
