import { Pool } from "pg";

declare global {
  var __invitacionesPgPool: Pool | undefined;
  var __invitacionesPgInit: Promise<void> | undefined;
}

/**
 * Resolves a configured PostgreSQL connection string across common
 * Vercel (Neon/Supabase/Storage), Render, and standard Prisma env var names.
 */
export function getDatabaseUrl(): string | undefined {
  const candidates = [
    process.env.DATABASE_URL,
    process.env.POSTGRES_URL,
    process.env.POSTGRES_PRISMA_URL,
    process.env.STORAGE_POSTGRES_URL,
    process.env.STORAGE_DATABASE_URL,
    process.env.ALMACENAMIENTO_POSTGRES_URL,
    process.env.ALMACENAMIENTO_DATABASE_URL,
    process.env.NEON_DATABASE_URL,
  ];
  for (const candidate of candidates) {
    const trimmed = candidate?.trim();
    if (trimmed) return trimmed;
  }

  for (const [key, value] of Object.entries(process.env)) {
    if (
      /^(.*_)?(DATABASE_URL|POSTGRES_URL|POSTGRES_PRISMA_URL)$/i.test(key) &&
      value?.trim()
    ) {
      return value.trim();
    }
  }
  return undefined;
}

export function isPostgresConfigured(): boolean {
  return Boolean(getDatabaseUrl());
}

export function getPgPool(): Pool {
  const connectionString = getDatabaseUrl();
  if (!connectionString) {
    throw new Error("DATABASE_URL / POSTGRES_URL no configurado.");
  }

  if (!globalThis.__invitacionesPgPool) {
    const isLocalHost =
      connectionString.includes("localhost") ||
      connectionString.includes("127.0.0.1") ||
      connectionString.includes("sslmode=disable");

    globalThis.__invitacionesPgPool = new Pool({
      connectionString,
      max: 5,
      idleTimeoutMillis: 15000,
      connectionTimeoutMillis: 10000,
      ssl: isLocalHost ? false : { rejectUnauthorized: false },
    });
  }

  return globalThis.__invitacionesPgPool;
}

/**
 * Ensures the JSONB tables exist without requiring a separate migration step.
 */
export async function ensurePostgresSchema(): Promise<void> {
  if (!globalThis.__invitacionesPgInit) {
    globalThis.__invitacionesPgInit = (async () => {
      const pool = getPgPool();
      await pool.query(`
        CREATE TABLE IF NOT EXISTS custom_invitations (
          slug TEXT PRIMARY KEY,
          plantilla_base_slug TEXT NOT NULL,
          cliente_nombre TEXT NOT NULL,
          cliente_telefono TEXT NOT NULL,
          notas_pedido TEXT NOT NULL DEFAULT '',
          contenido JSONB NOT NULL,
          creado_en TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          actualizado_en TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
      await pool.query(`
        CREATE TABLE IF NOT EXISTS invitation_guest_records (
          slug TEXT PRIMARY KEY,
          titulo TEXT NOT NULL,
          rsvps JSONB NOT NULL DEFAULT '[]'::jsonb,
          canciones JSONB NOT NULL DEFAULT '[]'::jsonb,
          fotos JSONB NOT NULL DEFAULT '[]'::jsonb,
          actualizado_en TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
    })().catch((err) => {
      globalThis.__invitacionesPgInit = undefined;
      throw err;
    });
  }

  await globalThis.__invitacionesPgInit;
}
