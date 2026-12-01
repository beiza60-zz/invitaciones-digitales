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
import {
  ensurePostgresSchema,
  getPgPool,
  isPostgresConfigured,
} from "@/lib/storage/postgres";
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

function rowToSavedClientInvitation(row: {
  slug: string;
  plantilla_base_slug: string;
  cliente_nombre: string;
  cliente_telefono: string;
  notas_pedido: string;
  contenido: InvitationContentData;
  creado_en: Date | string;
  actualizado_en: Date | string;
}): SavedClientInvitation {
  return {
    slug: row.slug,
    plantillaBaseSlug: row.plantilla_base_slug,
    clienteNombre: row.cliente_nombre,
    clienteTelefono: row.cliente_telefono,
    notasPedido: row.notas_pedido ?? "",
    contenido: row.contenido,
    creadoEn: new Date(row.creado_en).toISOString(),
    actualizadoEn: new Date(row.actualizado_en).toISOString(),
  };
}

export async function readCustomInvitationBySlug(
  rawSlug: string,
): Promise<SavedClientInvitation | null> {
  const slug = sanitizeSlug(rawSlug);
  if (!slug) return null;

  if (isPostgresConfigured()) {
    await ensurePostgresSchema();
    const res = await getPgPool().query(
      `SELECT slug, plantilla_base_slug, cliente_nombre, cliente_telefono, notas_pedido, contenido, creado_en, actualizado_en
       FROM custom_invitations WHERE slug = $1 LIMIT 1`,
      [slug],
    );
    return res.rows[0] ? rowToSavedClientInvitation(res.rows[0]) : null;
  }

  try {
    const raw = readFileSync(getFilePath(slug), "utf8");
    return JSON.parse(raw) as SavedClientInvitation;
  } catch {
    return null;
  }
}

export async function listCustomInvitations(): Promise<
  SavedClientInvitation[]
> {
  if (isPostgresConfigured()) {
    await ensurePostgresSchema();
    const res = await getPgPool().query(
      `SELECT slug, plantilla_base_slug, cliente_nombre, cliente_telefono, notas_pedido, contenido, creado_en, actualizado_en
       FROM custom_invitations ORDER BY actualizado_en DESC`,
    );
    return res.rows.map(rowToSavedClientInvitation);
  }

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

export async function saveCustomInvitation(input: {
  slug: string;
  plantillaBaseSlug: string;
  clienteNombre: string;
  clienteTelefono: string;
  notasPedido?: string;
  contenido: InvitationContentData;
}): Promise<
  { ok: true; record: SavedClientInvitation } | { ok: false; error: string }
> {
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

  const contenidoNormalizado: InvitationContentData = {
    ...input.contenido,
    slug,
  };
  const plantillaBaseSlug =
    input.plantillaBaseSlug || input.contenido.productoSlug;
  const cleanNombre = clienteNombre.slice(0, 120);
  const cleanTelefono = clienteTelefono.slice(0, 40);
  const cleanNotas = (input.notasPedido ?? "").trim().slice(0, 400);

  if (isPostgresConfigured()) {
    await ensurePostgresSchema();
    const res = await getPgPool().query(
      `INSERT INTO custom_invitations (
         slug, plantilla_base_slug, cliente_nombre, cliente_telefono, notas_pedido, contenido, creado_en, actualizado_en
       )
       VALUES ($1, $2, $3, $4, $5, $6::jsonb, NOW(), NOW())
       ON CONFLICT (slug) DO UPDATE SET
         plantilla_base_slug = EXCLUDED.plantilla_base_slug,
         cliente_nombre = EXCLUDED.cliente_nombre,
         cliente_telefono = EXCLUDED.cliente_telefono,
         notas_pedido = EXCLUDED.notas_pedido,
         contenido = EXCLUDED.contenido,
         actualizado_en = NOW()
       RETURNING slug, plantilla_base_slug, cliente_nombre, cliente_telefono, notas_pedido, contenido, creado_en, actualizado_en`,
      [
        slug,
        plantillaBaseSlug,
        cleanNombre,
        cleanTelefono,
        cleanNotas,
        JSON.stringify(contenidoNormalizado),
      ],
    );
    return { ok: true, record: rowToSavedClientInvitation(res.rows[0]) };
  }

  const existing = await readCustomInvitationBySlug(slug);
  const now = new Date().toISOString();

  const record: SavedClientInvitation = {
    slug,
    plantillaBaseSlug,
    clienteNombre: cleanNombre,
    clienteTelefono: cleanTelefono,
    notasPedido: cleanNotas,
    contenido: contenidoNormalizado,
    creadoEn: existing?.creadoEn ?? now,
    actualizadoEn: now,
  };

  writeFileSync(getFilePath(slug), JSON.stringify(record, null, 2), "utf8");
  return { ok: true, record };
}

export async function deleteCustomInvitation(
  rawSlug: string,
): Promise<boolean> {
  const slug = sanitizeSlug(rawSlug);
  if (!slug) return false;

  if (isPostgresConfigured()) {
    await ensurePostgresSchema();
    const res = await getPgPool().query(
      `DELETE FROM custom_invitations WHERE slug = $1`,
      [slug],
    );
    return (res.rowCount ?? 0) > 0;
  }

  try {
    rmSync(getFilePath(slug), { force: true });
    return true;
  } catch {
    return false;
  }
}
