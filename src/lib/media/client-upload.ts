export interface UploadedMediaResult {
  url: string;
  publicId?: string;
  storage: "cloudinary" | "local";
}

interface SignatureResponse {
  mode: "cloudinary" | "local";
  cloudName?: string;
  apiKey?: string;
  timestamp?: number;
  folder?: string;
  signature?: string;
}

/**
 * Uploads an image or audio file using direct signed Cloudinary upload when
 * configured (bypassing serverless body size limits), or falling back to
 * the local/Render `/api/media/upload` endpoint.
 */
export async function uploadMediaFile(
  file: File,
  slug: string,
): Promise<UploadedMediaResult> {
  const sigRes = await fetch("/api/media/signature", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ slug }),
  });

  if (sigRes.ok) {
    const sig = (await sigRes.json()) as SignatureResponse;
    if (
      sig.mode === "cloudinary" &&
      sig.cloudName &&
      sig.apiKey &&
      sig.timestamp &&
      sig.folder &&
      sig.signature
    ) {
      const cloudForm = new FormData();
      cloudForm.append("file", file);
      cloudForm.append("api_key", sig.apiKey);
      cloudForm.append("timestamp", String(sig.timestamp));
      cloudForm.append("folder", sig.folder);
      cloudForm.append("signature", sig.signature);

      const cloudUp = await fetch(
        `https://api.cloudinary.com/v1_1/${sig.cloudName}/auto/upload`,
        {
          method: "POST",
          body: cloudForm,
        },
      );

      if (!cloudUp.ok) {
        const errText = await cloudUp.text().catch(() => "");
        throw new Error(
          `No se pudo subir "${file.name}" a Cloudinary (${cloudUp.status}). ${errText.slice(0, 120)}`,
        );
      }

      const cloudData = (await cloudUp.json()) as {
        secure_url?: string;
        public_id?: string;
      };
      if (!cloudData.secure_url) {
        throw new Error("Cloudinary no devolvió una URL válida.");
      }

      return {
        url: cloudData.secure_url,
        publicId: cloudData.public_id,
        storage: "cloudinary",
      };
    }
  }

  const localForm = new FormData();
  localForm.append("slug", slug);
  localForm.append("file", file);

  const up = await fetch("/api/media/upload", {
    method: "POST",
    body: localForm,
  });

  if (!up.ok) {
    const payload = (await up.json().catch(() => null)) as {
      error?: string;
    } | null;
    throw new Error(
      payload?.error ??
        "No se pudo guardar uno de los archivos adjuntos en el servidor.",
    );
  }

  const data = (await up.json()) as { url: string; publicId?: string };
  return {
    url: data.url,
    publicId: data.publicId,
    storage: "local",
  };
}
