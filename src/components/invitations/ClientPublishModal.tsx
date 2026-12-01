"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BookmarkCheck,
  Check,
  Copy,
  ExternalLink,
  FileSpreadsheet,
  MessageCircle,
  X,
} from "lucide-react";
import type { SavedClientInvitation } from "@/lib/storage/custom-invitations";
import type { InvitationContentData } from "@/types/domain";

export interface SavedClientMeta {
  slug: string;
  clienteNombre: string;
  clienteTelefono: string;
  notasPedido: string;
}

function makeSlugSuggestion(raw: string): string {
  return raw
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function isLocalBrowserUrl(url?: string): url is string {
  return Boolean(url && (url.startsWith("blob:") || url.startsWith("data:")));
}

async function persistLocalMediaUrl(
  url: string,
  targetSlug: string,
  fallbackName: string,
): Promise<string> {
  const response = await fetch(url);
  const blob = await response.blob();
  const mime = blob.type || "application/octet-stream";
  const ext = mime.includes("png")
    ? ".png"
    : mime.includes("webp")
      ? ".webp"
      : mime.includes("mpeg") || mime.includes("mp3")
        ? ".mp3"
        : mime.includes("wav")
          ? ".wav"
          : ".jpg";
  const file = new File([blob], `${fallbackName}${ext}`, { type: mime });
  const form = new FormData();
  form.append("slug", targetSlug);
  form.append("file", file);

  const up = await fetch("/api/media/upload", { method: "POST", body: form });
  if (!up.ok) {
    throw new Error("No se pudo guardar uno de los archivos adjuntos en el servidor.");
  }
  const data = (await up.json()) as { url: string };
  return data.url;
}

async function resolveAllInvitationMedia(
  data: InvitationContentData,
  targetSlug: string,
): Promise<InvitationContentData> {
  const next = structuredClone(data);

  if (isLocalBrowserUrl(next.fotografias.portada.src)) {
    next.fotografias.portada.src = await persistLocalMediaUrl(
      next.fotografias.portada.src,
      targetSlug,
      "portada",
    );
    next.fotografias.portada.cloudinaryPublicId = undefined;
  }

  if (isLocalBrowserUrl(next.fotografias.secundaria.src)) {
    next.fotografias.secundaria.src = await persistLocalMediaUrl(
      next.fotografias.secundaria.src,
      targetSlug,
      "secundaria",
    );
    next.fotografias.secundaria.cloudinaryPublicId = undefined;
  }

  if (next.fotografias.cierre && isLocalBrowserUrl(next.fotografias.cierre.src)) {
    next.fotografias.cierre.src = await persistLocalMediaUrl(
      next.fotografias.cierre.src,
      targetSlug,
      "cierre",
    );
    next.fotografias.cierre.cloudinaryPublicId = undefined;
  }

  for (let i = 0; i < next.fotografias.galeria.length; i++) {
    const item = next.fotografias.galeria[i];
    if (isLocalBrowserUrl(item.src)) {
      item.src = await persistLocalMediaUrl(item.src, targetSlug, `galeria-${i + 1}`);
      item.cloudinaryPublicId = undefined;
    }
  }

  if (next.audioOpcional?.audioUrl && isLocalBrowserUrl(next.audioOpcional.audioUrl)) {
    next.audioOpcional.audioUrl = await persistLocalMediaUrl(
      next.audioOpcional.audioUrl,
      targetSlug,
      "musica",
    );
  }

  if (next.audioOpcional?.portadaUrl && isLocalBrowserUrl(next.audioOpcional.portadaUrl)) {
    next.audioOpcional.portadaUrl = await persistLocalMediaUrl(
      next.audioOpcional.portadaUrl,
      targetSlug,
      "caratula-musica",
    );
  }

  if (next.mesaRegalos?.qrImagenUrl && isLocalBrowserUrl(next.mesaRegalos.qrImagenUrl)) {
    next.mesaRegalos.qrImagenUrl = await persistLocalMediaUrl(
      next.mesaRegalos.qrImagenUrl,
      targetSlug,
      "qr-regalos",
    );
  }

  next.slug = targetSlug;
  return next;
}

interface ClientPublishModalProps {
  editableData: InvitationContentData;
  savedClientMeta?: SavedClientMeta;
  onPublished: (saved: SavedClientInvitation) => void;
  onClose: () => void;
}

export function ClientPublishModal({
  editableData,
  savedClientMeta,
  onPublished,
  onClose,
}: ClientPublishModalProps) {
  const defaultSlug =
    savedClientMeta?.slug ||
    makeSlugSuggestion(`${editableData.productoSlug}-${editableData.tituloPrincipal}`) ||
    `${editableData.productoSlug}-clienta`;

  const [clienteNombre, setClienteNombre] = useState(savedClientMeta?.clienteNombre ?? "");
  const [clienteTelefono, setClienteTelefono] = useState(savedClientMeta?.clienteTelefono ?? "");
  const [customSlug, setCustomSlug] = useState(defaultSlug);
  const [notasPedido, setNotasPedido] = useState(savedClientMeta?.notasPedido ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [publishedRecord, setPublishedRecord] = useState<SavedClientInvitation | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const cleanSlugPreview = makeSlugSuggestion(customSlug) || "mi-invitacion";

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaving(true);

    try {
      const targetSlug = makeSlugSuggestion(customSlug);
      if (targetSlug.length < 2) {
        setError("Define un enlace público válido (ej. xv-sofia-2027).");
        setSaving(false);
        return;
      }

      const resolvedContent = await resolveAllInvitationMedia(editableData, targetSlug);
      const res = await fetch("/api/personalizaciones", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: targetSlug,
          plantillaBaseSlug: editableData.productoSlug,
          clienteNombre,
          clienteTelefono,
          notasPedido,
          contenido: resolvedContent,
        }),
      });

      const body = (await res.json()) as SavedClientInvitation & { error?: string };
      if (!res.ok) {
        setError(body.error ?? "No se pudo guardar la invitación personalizada.");
        setSaving(false);
        return;
      }

      setPublishedRecord(body);
      onPublished(body);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Ocurrió un problema guardando la invitación.",
      );
    } finally {
      setSaving(false);
    }
  };

  const fullPublicUrl =
    publishedRecord && typeof window !== "undefined"
      ? `${window.location.origin}/invitacion/${publishedRecord.slug}`
      : publishedRecord
        ? `/invitacion/${publishedRecord.slug}`
        : "";

  const cleanPhoneDigits = publishedRecord
    ? publishedRecord.clienteTelefono.replace(/\D/g, "")
    : "";
  const waHref =
    publishedRecord && cleanPhoneDigits.length >= 7
      ? `https://wa.me/${cleanPhoneDigits}?text=${encodeURIComponent(
          `¡Hola ${publishedRecord.clienteNombre}! Aquí tienes el enlace público de tu invitación digital "${publishedRecord.contenido.tituloPrincipal}" lista para compartir con tus invitados: ${fullPublicUrl}`,
        )}`
      : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-champagne/40 bg-marfil p-6 text-carbon sm:p-8"
      >
        <button
          type="button"
          aria-label="Cerrar"
          onClick={onClose}
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-carbon/15 text-carbon/70 hover:text-carbon"
        >
          <X className="h-4 w-4" />
        </button>

        {publishedRecord ? (
          <div className="space-y-5 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-carbon text-champagne">
              <BookmarkCheck className="h-6 w-6" />
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-deep">
                Guardado y publicado permanentemente
              </p>
              <h2 className="mt-1 font-serif text-3xl text-carbon">
                {publishedRecord.contenido.tituloPrincipal}
              </h2>
              <p className="mt-1 text-xs text-ink-secondary">
                Clienta: <strong>{publishedRecord.clienteNombre}</strong> · Tel:{" "}
                <span className="font-mono">{publishedRecord.clienteTelefono}</span>
              </p>
            </div>

            <div className="rounded-2xl border border-arena bg-blanco p-4 text-left">
              <p className="text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                Enlace público único para tus invitados
              </p>
              <p className="mt-1 break-all font-mono text-xs font-medium text-carbon">
                {fullPublicUrl}
              </p>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(fullPublicUrl);
                    setCopiedLink(true);
                    window.setTimeout(() => setCopiedLink(false), 2200);
                  } catch {}
                }}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-carbon/20 bg-blanco px-4 py-2.5 text-xs font-medium text-carbon hover:border-carbon"
              >
                {copiedLink ? <Check className="h-4 w-4 text-gold-deep" /> : <Copy className="h-4 w-4" />}
                {copiedLink ? "Enlace copiado" : "Copiar enlace público"}
              </button>

              <Link
                href={`/invitacion/${publishedRecord.slug}`}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-carbon px-4 py-2.5 text-xs font-medium text-marfil hover:bg-borgona"
              >
                Abrir enlace público
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              <Link
                href={`/registros/${publishedRecord.slug}`}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-champagne/70 bg-arena/65 px-4 py-2.5 text-xs font-medium text-carbon hover:bg-arena"
              >
                <FileSpreadsheet className="h-4 w-4 text-gold-deep" />
                Invitados / Excel aislado
              </Link>

              {waHref && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-emerald-800 px-4 py-2.5 text-xs font-medium text-white hover:bg-emerald-900"
                >
                  <MessageCircle className="h-4 w-4" />
                  Enviar a mi clienta
                </a>
              )}
            </div>
          </div>
        ) : (
          <form onSubmit={(e) => void handleSave(e)} className="space-y-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-deep">
                Guardar invitación de clienta
              </p>
              <h2 className="mt-1 font-serif text-3xl text-carbon">
                Publicar enlace único
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                Guarda todos los textos, fotos, música y código QR editados junto a los datos de
                tu clienta para generar su enlace público y su Excel separado.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="pub-client-name"
                  className="block text-[10px] font-medium uppercase tracking-[0.18em] text-ink-muted"
                >
                  Nombre de la clienta *
                </label>
                <input
                  id="pub-client-name"
                  type="text"
                  required
                  value={clienteNombre}
                  onChange={(e) => setClienteNombre(e.target.value)}
                  placeholder="Ej. Patricia Gómez"
                  className="mt-1 min-h-[42px] w-full rounded-xl border border-carbon/15 bg-blanco px-3.5 py-2 text-sm text-carbon focus:border-carbon focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="pub-client-phone"
                  className="block text-[10px] font-medium uppercase tracking-[0.18em] text-ink-muted"
                >
                  Teléfono / WhatsApp *
                </label>
                <input
                  id="pub-client-phone"
                  type="tel"
                  required
                  value={clienteTelefono}
                  onChange={(e) => setClienteTelefono(e.target.value)}
                  placeholder="Ej. 59171234567"
                  className="mt-1 min-h-[42px] w-full rounded-xl border border-carbon/15 bg-blanco px-3.5 py-2 text-sm text-carbon focus:border-carbon focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="pub-client-slug"
                className="block text-[10px] font-medium uppercase tracking-[0.18em] text-ink-muted"
              >
                Nombre del enlace público único *
              </label>
              <input
                id="pub-client-slug"
                type="text"
                required
                value={customSlug}
                onChange={(e) => setCustomSlug(e.target.value)}
                placeholder="ej. xv-sofia-gomez"
                className="mt-1 min-h-[42px] w-full rounded-xl border border-carbon/15 bg-blanco px-3.5 py-2 font-mono text-xs text-carbon focus:border-carbon focus:outline-none"
              />
              <p className="mt-1 text-[11px] text-ink-secondary">
                Enlace resultante:{" "}
                <strong className="font-mono text-carbon">
                  /invitacion/{cleanSlugPreview}
                </strong>
              </p>
            </div>

            <div>
              <label
                htmlFor="pub-client-notes"
                className="block text-[10px] font-medium uppercase tracking-[0.18em] text-ink-muted"
              >
                Notas del pedido (opcional)
              </label>
              <textarea
                id="pub-client-notes"
                rows={2}
                value={notasPedido}
                onChange={(e) => setNotasPedido(e.target.value)}
                placeholder="Ciudad, fecha de entrega o detalle interno"
                className="mt-1 w-full rounded-xl border border-carbon/15 bg-blanco px-3.5 py-2 text-sm text-carbon focus:border-carbon focus:outline-none"
              />
            </div>

            {error && (
              <p role="alert" className="rounded-xl bg-rose/20 p-3 text-xs font-medium text-borgona">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={saving}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-carbon px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-marfil hover:bg-borgona disabled:opacity-70"
            >
              <BookmarkCheck className="h-4 w-4 text-champagne" />
              {saving ? "Guardando archivos y enlace..." : "Guardar y publicar enlace"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
