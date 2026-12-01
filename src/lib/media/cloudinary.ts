export type MediaResourceType = "image" | "audio" | "video";

export interface MediaAsset {
  id: string;
  tipo: MediaResourceType;
  /** Either a Cloudinary public_id (e.g. "invitaciones/val-xv/hero") or a local path ("/images/..."). */
  src: string;
  cloudinaryPublicId?: string;
  alt?: string;
  width?: number;
  height?: number;
  durationSeconds?: number;
}

export interface CloudinaryTransformOptions {
  width?: number;
  quality?: "auto" | number;
  format?: "auto" | "webp" | "avif";
}

const CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

/**
 * Resolves a media asset URL, prioritizing Cloudinary when configured and
 * falling back seamlessly to local assets or full HTTPS URLs.
 */
export function resolveMediaUrl(
  asset: Pick<MediaAsset, "src" | "cloudinaryPublicId" | "tipo">,
  options: CloudinaryTransformOptions = {},
): string {
  if (
    asset.src.startsWith("http://") ||
    asset.src.startsWith("https://") ||
    asset.src.startsWith("blob:") ||
    asset.src.startsWith("data:")
  ) {
    return asset.src;
  }

  if (asset.cloudinaryPublicId && CLOUD_NAME) {
    const resourceSegment = asset.tipo === "image" ? "image" : "video";
    const transforms =
      asset.tipo === "image"
        ? [
            `f_${options.format ?? "auto"}`,
            `q_${options.quality ?? "auto"}`,
            options.width ? `w_${options.width}` : null,
            "c_limit",
          ]
            .filter(Boolean)
            .join(",")
        : "q_auto";

    return `https://res.cloudinary.com/${CLOUD_NAME}/${resourceSegment}/upload/${transforms}/${asset.cloudinaryPublicId}`;
  }

  return asset.src;
}
