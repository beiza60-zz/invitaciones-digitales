"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  FileSpreadsheet,
  Lock,
  MessageCircle,
  Pencil,
  Search,
  Trash2,
} from "lucide-react";
import { unlockAdminSession } from "@/lib/security/admin-client";
import type { SavedClientInvitation } from "@/lib/storage/custom-invitations";

export function ClientPanelDashboard() {
  const [items, setItems] = useState<SavedClientInvitation[]>([]);
  const [loading, setLoading] = useState(true);
  const [requiresAuth, setRequiresAuth] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [unlocking, setUnlocking] = useState(false);
  const [search, setSearch] = useState("");
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const loadItems = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/personalizaciones", { cache: "no-store" });
      if (res.status === 401) {
        setRequiresAuth(true);
        setItems([]);
        return;
      }
      if (res.ok) {
        const data = (await res.json()) as SavedClientInvitation[];
        setRequiresAuth(false);
        setItems(data);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    void fetch("/api/personalizaciones", { cache: "no-store" })
      .then(async (res) => {
        if (!active) return;
        if (res.status === 401) {
          setRequiresAuth(true);
          setItems([]);
          return;
        }
        if (res.ok) {
          const data = (await res.json()) as SavedClientInvitation[];
          if (!active) return;
          setRequiresAuth(false);
          setItems(data);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setUnlocking(true);
    const result = await unlockAdminSession(adminPassword);
    setUnlocking(false);
    if (!result.ok) {
      setAuthError(result.error);
      return;
    }
    setAdminPassword("");
    await loadItems();
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (it) =>
        it.clienteNombre.toLowerCase().includes(q) ||
        it.clienteTelefono.toLowerCase().includes(q) ||
        it.slug.toLowerCase().includes(q) ||
        it.contenido.tituloPrincipal.toLowerCase().includes(q),
    );
  }, [items, search]);

  const handleCopyUrl = async (slug: string) => {
    const url = `${window.location.origin}/invitacion/${slug}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedSlug(slug);
      window.setTimeout(() => setCopiedSlug(null), 2200);
    } catch {}
  };

  const handleDelete = async (slug: string) => {
    const res = await fetch(
      `/api/personalizaciones/${encodeURIComponent(slug)}`,
      {
        method: "DELETE",
      },
    );
    if (res.ok) {
      setItems((prev) => prev.filter((item) => item.slug !== slug));
    }
  };

  return (
    <div className="min-h-screen bg-marfil text-carbon">
      <header className="sticky top-0 z-30 border-b border-carbon/10 bg-blanco/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/vista-previa"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-carbon/15 px-3 py-1.5 text-xs text-carbon hover:border-champagne"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Catálogo
            </Link>
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold-deep">
                Administración · Invitaciones Guardadas
              </p>
              <h1 className="font-serif text-2xl text-carbon sm:text-3xl">
                Clientas y enlaces publicados
              </h1>
            </div>
          </div>

          <Link
            href="/vista-previa/butterfly-dreams"
            className="inline-flex min-h-[40px] items-center rounded-full bg-carbon px-4 py-2 text-xs font-medium text-marfil hover:bg-borgona"
          >
            + Personalizar nueva invitación
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-8">
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por nombre de clienta, teléfono o enlace..."
            className="min-h-[44px] w-full rounded-full border border-carbon/15 bg-blanco py-2 pr-4 pl-10 text-sm text-carbon focus:border-carbon focus:outline-none"
          />
        </div>

        {loading ? (
          <p className="py-12 text-center text-sm text-ink-muted">
            Cargando invitaciones guardadas...
          </p>
        ) : requiresAuth ? (
          <form
            onSubmit={(e) => void handleUnlock(e)}
            className="mx-auto max-w-md space-y-4 rounded-3xl border border-champagne/60 bg-blanco p-8 text-center shadow-sm"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-carbon text-champagne">
              <Lock className="h-5 w-5" />
            </div>
            <h2 className="font-serif text-2xl text-carbon">
              Panel administrativo protegido
            </h2>
            <p className="text-xs leading-relaxed text-ink-secondary">
              Ingresa la contraseña configurada en{" "}
              <code className="font-mono">ADMIN_PASSWORD</code> para administrar
              los pedidos de tus clientas.
            </p>
            <input
              type="password"
              required
              value={adminPassword}
              onChange={(e) => setAdminPassword(e.target.value)}
              placeholder="Contraseña de administración"
              className="min-h-[44px] w-full rounded-xl border border-carbon/15 bg-marfil px-4 py-2 text-sm text-carbon focus:border-carbon focus:outline-none"
            />
            {authError && (
              <p className="text-xs font-medium text-borgona">{authError}</p>
            )}
            <button
              type="submit"
              disabled={unlocking}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-carbon px-6 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-marfil hover:bg-borgona disabled:opacity-60"
            >
              {unlocking ? "Verificando..." : "Entrar al panel"}
            </button>
          </form>
        ) : filtered.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-champagne/70 bg-blanco p-8 text-center">
            <h2 className="font-serif text-2xl text-carbon">
              No hay invitaciones guardadas todavía
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-ink-secondary">
              Abre cualquier diseño del catálogo, personaliza textos, fotos,
              música y código QR desde <strong>Editar datos</strong> y pulsa{" "}
              <strong>Guardar clienta</strong> para generar su enlace público
              aquí.
            </p>
            <Link
              href="/vista-previa/butterfly-dreams"
              className="mt-5 inline-flex min-h-[44px] items-center rounded-full bg-carbon px-6 py-2.5 text-xs uppercase tracking-[0.18em] text-marfil"
            >
              Personalizar ahora
            </Link>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {filtered.map((item) => {
              const digits = item.clienteTelefono.replace(/\D/g, "");
              const waHref =
                digits.length >= 7
                  ? `https://wa.me/${digits}?text=${encodeURIComponent(
                      `¡Hola ${item.clienteNombre}! Aquí tienes el enlace público de tu invitación "${item.contenido.tituloPrincipal}": ${typeof window !== "undefined" ? window.location.origin : ""}/invitacion/${item.slug}`,
                    )}`
                  : null;

              return (
                <article
                  key={item.slug}
                  className="flex flex-col justify-between rounded-3xl border border-carbon/10 bg-blanco p-6 shadow-xs"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-deep">
                          Plantilla {item.plantillaBaseSlug}
                        </p>
                        <h2 className="mt-1 font-serif text-2xl text-carbon">
                          {item.contenido.tituloPrincipal}
                        </h2>
                      </div>
                      <button
                        type="button"
                        aria-label={`Eliminar ${item.slug}`}
                        onClick={() => void handleDelete(item.slug)}
                        className="rounded-full border border-carbon/10 p-2 text-ink-muted hover:text-borgona"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 space-y-1 text-xs text-ink-secondary">
                      <p>
                        <strong className="text-carbon">Clienta:</strong>{" "}
                        {item.clienteNombre}
                      </p>
                      <p>
                        <strong className="text-carbon">Teléfono:</strong>{" "}
                        <span className="font-mono">
                          {item.clienteTelefono}
                        </span>
                      </p>
                      <p>
                        <strong className="text-carbon">Enlace público:</strong>{" "}
                        <span className="font-mono text-carbon">
                          /invitacion/{item.slug}
                        </span>
                      </p>
                      {item.notasPedido && (
                        <p className="italic text-ink-muted">
                          {item.notasPedido}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-2 border-t border-arena pt-4">
                    <button
                      type="button"
                      onClick={() => void handleCopyUrl(item.slug)}
                      className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-carbon/15 bg-marfil px-3 py-1.5 text-xs font-medium text-carbon hover:border-carbon"
                    >
                      {copiedSlug === item.slug ? (
                        <Check className="h-3.5 w-3.5 text-gold-deep" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copiedSlug === item.slug ? "Copiado" : "Copiar enlace"}
                    </button>

                    <Link
                      href={`/invitacion/${item.slug}`}
                      className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-carbon px-3 py-1.5 text-xs font-medium text-marfil hover:bg-borgona"
                    >
                      Abrir pública
                      <ExternalLink className="h-3.5 w-3.5" />
                    </Link>

                    <Link
                      href={`/vista-previa/${item.plantillaBaseSlug}?editar=${encodeURIComponent(item.slug)}`}
                      className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-carbon/15 px-3 py-1.5 text-xs text-carbon hover:border-champagne"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Seguir editando
                    </Link>

                    <Link
                      href={`/registros/${item.slug}`}
                      className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-champagne/65 bg-arena/60 px-3 py-1.5 text-xs font-medium text-carbon hover:bg-arena"
                    >
                      <FileSpreadsheet className="h-3.5 w-3.5 text-gold-deep" />
                      Invitados / Excel
                    </Link>

                    {waHref && (
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="col-span-2 inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-emerald-800 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-900"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        Enviar enlace a {item.clienteNombre} por WhatsApp
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
