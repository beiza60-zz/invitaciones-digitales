import {
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { DEMO_INVITATIONS_BY_SLUG } from "@/data/invitations-demo";
import { resolveDataSubdir } from "@/lib/storage/data-dir";
import type { InvitationContentData } from "@/types/domain";

export interface SavedClientInvitation {
  slug: string;
  plantillaBaseSlug: string;
  clienteNombre: string;
  clienteTelefono: string;
  notasPedido: string;
  contenido: InvitationContentData;
  creadoEn: string;
  actualizadoEn: string;
}

function getCustomDir(): string {
  return resolveDataSubdir("custom-invitations");
}

export function sanitizeSlug(raw: string): string | null {
  const normalized = raw
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  if (normalized.length < 2 || normalized.length > 80) return null;
  return normalized;
}

export function isReservedDemoSlug(slug: string): boolean {
  return Boolean(DEMO_INVITATIONS_BY_SLUG[slug]);
}

function getFilePath(slug: string): string {
  const dir = getCustomDir();
  mkdirSync(dir, { recursive: true });
  return join(dir, `${slug}.json`);
}

export function readCustomInvitationBySlug(
  rawSlug: string,
): SavedClientInvitation | null {
  const slug = sanitizeSlug(rawSlug);
  if (!slug) return null;
  try {
    const raw = readFileSync(getFilePath(slug), "utf8");
    return JSON.parse(raw) as SavedClientInvitation;
  } catch {
    return null;
  }
}

export function listCustomInvitations(): SavedClientInvitation[] {
  const dir = getCustomDir();
  mkdirSync(dir, { recursive: true });
  const files = readdirSync(dir).filter((f) => f.endsWith(".json"));
  const items: SavedClientInvitation[] = [];

  for (const file of files) {
    try {
      const raw = readFileSync(join(dir, file), "utf8");
      items.push(JSON.parse(raw) as SavedClientInvitation);
    } catch {
      // Ignora archivos dañados
    }
  }

  return items.sort(
    (a, b) =>
      new Date(b.actualizadoEn).getTime() - new Date(a.actualizadoEn).getTime(),
  );
}

export function saveCustomInvitation(input: {
  slug: string;
  plantillaBaseSlug: string;
  clienteNombre: string;
  clienteTelefono: string;
  notasPedido?: string;
  contenido: InvitationContentData;
}): { ok: true; record: SavedClientInvitation } | { ok: false; error: string } {
  const slug = sanitizeSlug(input.slug);
  if (!slug) {
    return {
      ok: false,
      error:
        "El enlace (slug) debe tener al menos 2 caracteres válidos (letras, números o guiones).",
    };
  }

  if (isReservedDemoSlug(slug)) {
    return {
      ok: false,
      error: `El enlace "${slug}" corresponde a una plantilla oficial de demostración. Usa un enlace único para tu clienta (ej. ${slug}-valeria).`,
    };
  }

  const clienteNombre = input.clienteNombre.trim();
  const clienteTelefono = input.clienteTelefono.trim();
  if (clienteNombre.length < 2) {
    return { ok: false, error: "Ingresa el nombre de tu clienta." };
  }
  if (clienteTelefono.length < 6) {
    return {
      ok: false,
      error: "Ingresa un número de teléfono válido para la clienta.",
    };
  }

  const existing = readCustomInvitationBySlug(slug);
  const now = new Date().toISOString();

  const contenidoNormalizado: InvitationContentData = {
    ...input.contenido,
    slug,
  };

  const record: SavedClientInvitation = {
    slug,
    plantillaBaseSlug: input.plantillaBaseSlug || input.contenido.productoSlug,
    clienteNombre: clienteNombre.slice(0, 120),
    clienteTelefono: clienteTelefono.slice(0, 40),
    notasPedido: (input.notasPedido ?? "").trim().slice(0, 400),
    contenido: contenidoNormalizado,
    creadoEn: existing?.creadoEn ?? now,
    actualizadoEn: now,
  };

  writeFileSync(getFilePath(slug), JSON.stringify(record, null, 2), "utf8");
  return { ok: true, record };
}

export function deleteCustomInvitation(rawSlug: string): boolean {
  const slug = sanitizeSlug(rawSlug);
  if (!slug) return false;
  try {
    rmSync(getFilePath(slug), { force: true });
    return true;
  } catch {
    return false;
  }
}
