import { createHash } from "node:crypto";
import { sanitizeSlug } from "@/lib/storage/custom-invitations";

export interface CloudinaryCredentials {
  cloudName: string;
  apiKey: string;
  apiSecret: string;
}

export interface SignedCloudinaryPayload {
  cloudName: string;
  apiKey: string;
  timestamp: number;
  folder: string;
  signature: string;
}

export function getCloudinaryStatus(): {
  configured: boolean;
  missing: string[];
  vercelEnv: string;
} {
  const hasCloudName = Boolean(
    process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME?.trim() ||
    process.env.CLOUDINARY_CLOUD_NAME?.trim(),
  );
  const hasApiKey = Boolean(process.env.CLOUDINARY_API_KEY?.trim());
  const hasApiSecret = Boolean(process.env.CLOUDINARY_API_SECRET?.trim());

  const missing: string[] = [];
  if (!hasCloudName) missing.push("CLOUDINARY_CLOUD_NAME");
  if (!hasApiKey) missing.push("CLOUDINARY_API_KEY");
  if (!hasApiSecret) missing.push("CLOUDINARY_API_SECRET");

  return {
    configured: missing.length === 0,
    missing,
    vercelEnv: process.env.VERCEL_ENV || process.env.NODE_ENV || "local",
  };
}

export function getCloudinaryCredentials(): CloudinaryCredentials | null {
  const cloudName =
    process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME?.trim() ||
    process.env.CLOUDINARY_CLOUD_NAME?.trim() ||
    "";
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim() || "";
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim() || "";

  if (!cloudName || !apiKey || !apiSecret) {
    return null;
  }

  return { cloudName, apiKey, apiSecret };
}

export function createCloudinaryUploadSignature(
  rawSlug: string,
): SignedCloudinaryPayload | null {
  const creds = getCloudinaryCredentials();
  if (!creds) return null;

  const slug = sanitizeSlug(rawSlug) ?? "general";
  const folder = `invitaciones/${slug}`;
  const timestamp = Math.floor(Date.now() / 1000);
  const toSign = `folder=${folder}&timestamp=${timestamp}${creds.apiSecret}`;
  const signature = createHash("sha1").update(toSign).digest("hex");

  return {
    cloudName: creds.cloudName,
    apiKey: creds.apiKey,
    timestamp,
    folder,
    signature,
  };
}

export async function uploadFileToCloudinaryServer(
  file: File,
  rawSlug: string,
): Promise<{ url: string; publicId: string }> {
  const signed = createCloudinaryUploadSignature(rawSlug);
  if (!signed) {
    throw new Error("Cloudinary no está configurado en el servidor.");
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("api_key", signed.apiKey);
  formData.append("timestamp", String(signed.timestamp));
  formData.append("folder", signed.folder);
  formData.append("signature", signed.signature);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${signed.cloudName}/auto/upload`,
    {
      method: "POST",
      body: formData,
    },
  );

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(
      `Error subiendo archivo a Cloudinary (${response.status}): ${detail.slice(0, 160)}`,
    );
  }

  const payload = (await response.json()) as {
    secure_url?: string;
    public_id?: string;
  };
  if (!payload.secure_url) {
    throw new Error("Cloudinary no devolvió una URL pública válida.");
  }

  return {
    url: payload.secure_url,
    publicId: payload.public_id ?? "",
  };
}
