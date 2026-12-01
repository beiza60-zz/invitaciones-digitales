"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  Download,
  ExternalLink,
  FileSpreadsheet,
  Music,
  RefreshCw,
  Users,
} from "lucide-react";
import { OFFICIAL_CATALOG } from "@/data/catalog";
import type { SavedClientInvitation } from "@/lib/storage/custom-invitations";
import type { InvitationGuestRecords } from "@/lib/storage/guest-records";
import { cn } from "@/lib/utils";

type TabSection = "rsvp" | "canciones" | "fotos";

export function GuestRecordsDashboard({
  slug,
  tituloInicial,
}: {
  slug: string;
  tituloInicial: string;
}) {
  const [records, setRecords] = useState<InvitationGuestRecords | null>(null);
  const [customSlugs, setCustomSlugs] = useState<{ slug: string; label: string }[]>([]);
  const [activeTab, setActiveTab] = useState<TabSection>("rsvp");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchLatest = async () => {
    const res = await fetch(`/api/invitaciones/${encodeURIComponent(slug)}/registros`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    return (await res.json()) as InvitationGuestRecords;
  };

  const loadRecords = async () => {
    setRefreshing(true);
    try {
      const data = await fetchLatest();
      if (data) setRecords(data);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    let mounted = true;
    const sync = () => {
      void fetch(`/api/invitaciones/${encodeURIComponent(slug)}/registros`, {
        cache: "no-store",
      })
        .then((res) => (res.ok ? (res.json() as Promise<InvitationGuestRecords>) : null))
        .then((data) => {
          if (!mounted) return;
          if (data) setRecords(data);
          setLoading(false);
        })
        .catch(() => {
          if (mounted) setLoading(false);
        });
    };
    sync();
    void fetch("/api/personalizaciones", { cache: "no-store" })
      .then((res) => (res.ok ? (res.json() as Promise<SavedClientInvitation[]>) : []))
      .then((list) => {
        if (!mounted || !Array.isArray(list)) return;
        setCustomSlugs(
          list.map((it) => ({
            slug: it.slug,
            label: `${it.contenido.tituloPrincipal} (${it.clienteNombre})`,
          })),
        );
      })
      .catch(() => {});

    // Actualización constante automática cada 4 segundos para reflejar respuestas en vivo
    const timer = window.setInterval(sync, 4000);
    return () => {
      mounted = false;
      window.clearInterval(timer);
    };
  }, [slug]);

  const rsvps = records?.rsvps ?? [];
  const canciones = records?.canciones ?? [];
  const fotos = records?.fotos ?? [];

  const confirmedCount = rsvps.filter((r) => r.asiste === "si").length;
  const totalPasses = rsvps
    .filter((r) => r.asiste === "si")
    .reduce((acc, item) => acc + item.pases, 0);
  const declinedCount = rsvps.filter((r) => r.asiste === "no").length;

  return (
    <div className="min-h-screen bg-marfil text-carbon">
      {/* Barra superior del apartado privado por invitación */}
      <header className="sticky top-0 z-30 border-b border-carbon/10 bg-blanco/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/panel"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-champagne/65 bg-marfil px-3 py-1.5 text-xs font-medium text-carbon hover:bg-arena"
            >
              Panel clientas
            </Link>
            <Link
              href={`/vista-previa/${slug}`}
              className="hidden min-h-[38px] items-center gap-1.5 rounded-full border border-carbon/15 px-3 py-1.5 text-xs text-carbon hover:border-champagne sm:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Vista previa
            </Link>
            <div className="min-w-0">
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold-deep">
                Apartado Exclusivo · Sin Mezclar Invitaciones
              </p>
              <h1 className="truncate font-serif text-xl text-carbon sm:text-2xl">
                {records?.titulo || tituloInicial}{" "}
                <span className="font-mono text-xs text-ink-muted">({slug})</span>
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void loadRecords()}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-carbon/15 bg-marfil px-3 py-1.5 text-xs text-carbon hover:border-champagne"
            >
              <RefreshCw className={cn("h-3.5 w-3.5", refreshing && "animate-spin")} />
              En vivo
            </button>

            <a
              href={`/api/invitaciones/${encodeURIComponent(slug)}/excel`}
              download={`invitados-${slug}.xls`}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-carbon px-4 py-1.5 text-xs font-medium text-marfil hover:bg-borgona"
            >
              <FileSpreadsheet className="h-4 w-4 text-champagne" />
              Descargar Excel (.xls)
            </a>

            <Link
              href={`/invitacion/${slug}`}
              className="hidden min-h-[38px] items-center gap-1.5 rounded-full border border-carbon/15 px-3 py-1.5 text-xs text-ink-secondary hover:text-carbon sm:inline-flex"
            >
              Enlace público
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Selector rápido entre invitaciones separadas */}
        <div className="border-t border-arena bg-marfil/80 px-4 py-2 sm:px-8">
          <div className="mx-auto flex max-w-6xl items-center gap-1.5 overflow-x-auto">
            <span className="shrink-0 text-[10px] uppercase tracking-[0.18em] text-ink-muted">
              Cambiar invitación:
            </span>
            {customSlugs.map((item) => (
              <Link
                key={item.slug}
                href={`/registros/${item.slug}`}
                className={cn(
                  "shrink-0 rounded-full border border-champagne/50 px-3 py-1 text-[11px] transition-colors",
                  item.slug === slug
                    ? "bg-carbon font-medium text-marfil"
                    : "bg-blanco text-carbon hover:bg-arena",
                )}
              >
                {item.label}
              </Link>
            ))}
            {OFFICIAL_CATALOG.map((item) => (
              <Link
                key={item.slug}
                href={`/registros/${item.slug}`}
                className={cn(
                  "shrink-0 rounded-full px-3 py-1 text-[11px] transition-colors",
                  item.slug === slug
                    ? "bg-carbon font-medium text-marfil"
                    : "text-ink-secondary hover:bg-arena",
                )}
              >
                {item.nombre}
              </Link>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-8">
        {/* Tarjetas resumen */}
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          <div className="rounded-2xl border border-carbon/10 bg-blanco p-4">
            <p className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">
              Confirmados (RSVP)
            </p>
            <p className="mt-1 font-serif text-3xl text-carbon">{confirmedCount}</p>
            <p className="mt-0.5 text-[11px] text-ink-secondary">
              {declinedCount} no asisten
            </p>
          </div>

          <div className="rounded-2xl border border-carbon/10 bg-blanco p-4">
            <p className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">
              Total de Pases
            </p>
            <p className="mt-1 font-serif text-3xl text-carbon">{totalPasses}</p>
            <p className="mt-0.5 text-[11px] text-ink-secondary">Personas esperadas</p>
          </div>

          <div className="rounded-2xl border border-carbon/10 bg-blanco p-4">
            <p className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">
              Música Sugerida
            </p>
            <p className="mt-1 font-serif text-3xl text-carbon">{canciones.length}</p>
            <p className="mt-0.5 text-[11px] text-ink-secondary">Canciones propuestas</p>
          </div>

          <div className="rounded-2xl border border-carbon/10 bg-blanco p-4">
            <p className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">
              Fotos Registradas
            </p>
            <p className="mt-1 font-serif text-3xl text-carbon">{fotos.length}</p>
            <p className="mt-0.5 text-[11px] text-ink-secondary">Subidas por invitados</p>
          </div>
        </section>

        {/* Pestañas separadas por sección + exportación CSV por sección */}
        <section className="rounded-3xl border border-carbon/10 bg-blanco p-5 sm:p-7">
          <div className="flex flex-col justify-between gap-4 border-b border-arena pb-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveTab("rsvp")}
                className={cn(
                  "inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors",
                  activeTab === "rsvp"
                    ? "border-carbon bg-carbon text-marfil"
                    : "border-carbon/15 bg-marfil text-ink-secondary",
                )}
              >
                <Users className="h-3.5 w-3.5" />
                Asistencia RSVP ({rsvps.length})
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("canciones")}
                className={cn(
                  "inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors",
                  activeTab === "canciones"
                    ? "border-carbon bg-carbon text-marfil"
                    : "border-carbon/15 bg-marfil text-ink-secondary",
                )}
              >
                <Music className="h-3.5 w-3.5" />
                Música sugerida ({canciones.length})
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("fotos")}
                className={cn(
                  "inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors",
                  activeTab === "fotos"
                    ? "border-carbon bg-carbon text-marfil"
                    : "border-carbon/15 bg-marfil text-ink-secondary",
                )}
              >
                <Camera className="h-3.5 w-3.5" />
                Fotos invitados ({fotos.length})
              </button>
            </div>

            <a
              href={`/api/invitaciones/${encodeURIComponent(slug)}/excel?formato=csv&seccion=${activeTab}`}
              download={`invitados-${slug}-${activeTab}.csv`}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-champagne/65 bg-marfil px-4 py-1.5 text-xs font-medium text-carbon hover:bg-arena"
            >
              <Download className="h-3.5 w-3.5 text-gold-deep" />
              Exportar solo esta pestaña (.csv)
            </a>
          </div>

          {loading ? (
            <p className="py-10 text-center text-sm text-ink-muted">
              Cargando registros de {slug}...
            </p>
          ) : activeTab === "rsvp" ? (
            <div className="mt-5 overflow-x-auto">
              {rsvps.length === 0 ? (
                <p className="py-8 text-center text-sm text-ink-muted">
                  Aún no hay confirmaciones RSVP en el enlace público de{" "}
                  <strong className="text-carbon">{slug}</strong>.
                </p>
              ) : (
                <table className="w-full min-w-[540px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-arena text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                      <th className="py-3 pr-4">Invitado / Familia</th>
                      <th className="py-3 pr-4">Estado</th>
                      <th className="py-3 pr-4">Pases</th>
                      <th className="py-3 pr-4">Notas</th>
                      <th className="py-3">Registro</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-arena/60">
                    {rsvps.map((r) => (
                      <tr key={r.id}>
                        <td className="py-3 pr-4 font-medium text-carbon">{r.nombre}</td>
                        <td className="py-3 pr-4">
                          <span
                            className={cn(
                              "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                              r.asiste === "si"
                                ? "bg-emerald-100 text-emerald-900"
                                : "bg-rose/20 text-borgona",
                            )}
                          >
                            {r.asiste === "si" && <CheckCircle2 className="h-3 w-3" />}
                            {r.asiste === "si" ? "Asistirá" : "No asistirá"}
                          </span>
                        </td>
                        <td className="py-3 pr-4 font-mono text-xs">{r.pases}</td>
                        <td className="py-3 pr-4 text-xs text-ink-secondary">
                          {r.notas || "—"}
                        </td>
                        <td className="py-3 text-xs text-ink-muted">
                          {new Date(r.creadoEn).toLocaleString("es-BO")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          ) : activeTab === "canciones" ? (
            <div className="mt-5 overflow-x-auto">
              {canciones.length === 0 ? (
                <p className="py-8 text-center text-sm text-ink-muted">
                  Aún no hay sugerencias musicales en <strong className="text-carbon">{slug}</strong>.
                </p>
              ) : (
                <table className="w-full min-w-[480px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-arena text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                      <th className="py-3 pr-4">Música / Canción</th>
                      <th className="py-3 pr-4">Artista (opcional)</th>
                      <th className="py-3 pr-4">Invitado (opcional)</th>
                      <th className="py-3">Registro</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-arena/60">
                    {canciones.map((c) => (
                      <tr key={c.id}>
                        <td className="py-3 pr-4 font-medium text-carbon">{c.cancion}</td>
                        <td className="py-3 pr-4 text-ink-secondary">{c.artista || "—"}</td>
                        <td className="py-3 pr-4 text-ink-secondary">{c.invitado || "—"}</td>
                        <td className="py-3 text-xs text-ink-muted">
                          {new Date(c.creadoEn).toLocaleString("es-BO")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          ) : (
            <div className="mt-5 overflow-x-auto">
              {fotos.length === 0 ? (
                <p className="py-8 text-center text-sm text-ink-muted">
                  Aún no hay fotografías compartidas en{" "}
                  <strong className="text-carbon">{slug}</strong>.
                </p>
              ) : (
                <table className="w-full min-w-[480px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-arena text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                      <th className="py-3 pr-4">Archivo</th>
                      <th className="py-3 pr-4">Tamaño</th>
                      <th className="py-3 pr-4">Estado</th>
                      <th className="py-3">Registro</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-arena/60">
                    {fotos.map((f) => (
                      <tr key={f.id}>
                        <td className="py-3 pr-4 font-medium text-carbon">{f.nombreArchivo}</td>
                        <td className="py-3 pr-4 font-mono text-xs">
                          {Math.round(f.tamanoBytes / 1024)} KB
                        </td>
                        <td className="py-3 pr-4 text-xs text-ink-secondary">{f.estado}</td>
                        <td className="py-3 text-xs text-ink-muted">
                          {new Date(f.creadoEn).toLocaleString("es-BO")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
