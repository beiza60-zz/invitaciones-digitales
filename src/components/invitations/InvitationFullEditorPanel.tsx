"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  Calendar,
  Check,
  Copy,
  Download,
  FileJson,
  Gift,
  HeartHandshake,
  ImagePlus,
  MapPin,
  Music,
  Plus,
  RotateCcw,
  Trash2,
  Type,
  Upload,
} from "lucide-react";
import { resolveMediaUrl, type MediaAsset } from "@/lib/media/cloudinary";
import type { InvitationContentData, InvitationSectionKey } from "@/types/domain";
import { cn } from "@/lib/utils";

type EditorTabId =
  | "textos"
  | "familia"
  | "fecha"
  | "ubicacion"
  | "musica"
  | "fotos"
  | "regalos";

const TABS: { id: EditorTabId; label: string; icon: typeof Type }[] = [
  { id: "textos", label: "Textos", icon: Type },
  { id: "familia", label: "Padres", icon: HeartHandshake },
  { id: "fecha", label: "Fecha", icon: Calendar },
  { id: "ubicacion", label: "Ubicación", icon: MapPin },
  { id: "musica", label: "Música", icon: Music },
  { id: "fotos", label: "Fotos", icon: ImagePlus },
  { id: "regalos", label: "QR y Más", icon: Gift },
];

const ALL_SECTIONS: { key: InvitationSectionKey; label: string }[] = [
  { key: "portada", label: "Portada animada" },
  { key: "protagonista", label: "Retrato y nombre" },
  { key: "musica", label: "Música" },
  { key: "mensaje", label: "Mensaje inicial" },
  { key: "familiares", label: "Padres y padrinos" },
  { key: "calendario", label: "Calendario" },
  { key: "cuenta_regresiva", label: "Cuenta regresiva" },
  { key: "ceremonia_recepcion", label: "Ceremonia y recepción" },
  { key: "itinerario", label: "Itinerario" },
  { key: "vestimenta", label: "Código de vestimenta" },
  { key: "galeria", label: "Galería / Carrusel" },
  { key: "sugerir_cancion", label: "Sugerir canción" },
  { key: "mesa_regalos", label: "Mesa de regalos / QR" },
  { key: "rsvp", label: "Confirmación RSVP" },
  { key: "compartir_fotos", label: "Subir fotos invitados" },
  { key: "agradecimiento", label: "Cierre final" },
];

const ITINERARY_ICON_OPTIONS: NonNullable<
  InvitationContentData["itinerario"][number]["icono"]
>[] = ["ceremonia", "recepcion", "fotos", "cena", "brindis", "fiesta", "cierre"];

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("No se pudo leer el archivo"));
    reader.readAsDataURL(file);
  });
}

function splitIsoDateAndTime(fechaIso: string): { date: string; time: string } {
  const match = fechaIso.match(/^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})/);
  if (match) return { date: match[1], time: match[2] };
  return { date: "2027-09-25", time: "19:30" };
}

function buildIsoWithTimezone(date: string, time: string, existingIso: string): string {
  const tzMatch = existingIso.match(/([+-]\d{2}:\d{2}|Z)$/);
  const tz = tzMatch ? tzMatch[1] : "-04:00";
  return `${date || "2027-09-25"}T${time || "19:30"}:00${tz}`;
}

interface InvitationFullEditorPanelProps {
  data: InvitationContentData;
  initialData: InvitationContentData;
  onChange: (updater: (prev: InvitationContentData) => InvitationContentData) => void;
  onReset: () => void;
}

const inputCls =
  "mt-1 min-h-[38px] w-full rounded-lg border border-marfil/15 bg-[#181513] px-3 py-1.5 text-xs text-marfil placeholder:text-marfil/35 focus:border-champagne focus:outline-none";
const labelCls = "block text-[10px] uppercase tracking-[0.16em] text-marfil/65";

export function InvitationFullEditorPanel({
  data,
  initialData,
  onChange,
  onReset,
}: InvitationFullEditorPanelProps) {
  const [activeTab, setActiveTab] = useState<EditorTabId>("textos");
  const [copiedJson, setCopiedJson] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const jsonFileRef = useRef<HTMLInputElement | null>(null);

  const isoParts = splitIsoDateAndTime(data.fechaIso);

  const activeSections: InvitationSectionKey[] =
    data.seccionesVisibles && data.seccionesVisibles.length > 0
      ? data.seccionesVisibles
      : ALL_SECTIONS.map((s) => s.key);

  const toggleSection = (key: InvitationSectionKey) => {
    onChange((prev) => {
      const current =
        prev.seccionesVisibles && prev.seccionesVisibles.length > 0
          ? prev.seccionesVisibles
          : ALL_SECTIONS.map((s) => s.key);
      const exists = current.includes(key);
      const next = exists ? current.filter((k) => k !== key) : [...current, key];
      return {
        ...prev,
        seccionesVisibles: next.length > 0 ? next : [key],
      };
    });
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(data, null, 2));
      setCopiedJson(true);
      window.setTimeout(() => setCopiedJson(false), 2200);
    } catch {
      setCopiedJson(false);
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${data.slug || "invitacion"}-datos.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = async (file: File | undefined) => {
    if (!file) return;
    setImportError(null);
    try {
      const raw = await file.text();
      const parsed = JSON.parse(raw) as Partial<InvitationContentData>;
      if (!parsed || typeof parsed !== "object" || !parsed.tituloPrincipal) {
        setImportError("El archivo JSON no corresponde a datos válidos de invitación.");
        return;
      }
      onChange((prev) => ({
        ...prev,
        ...parsed,
        arquitectura: prev.arquitectura,
        slug: prev.slug,
        productoSlug: prev.productoSlug,
      }));
    } catch {
      setImportError("No se pudo leer el JSON seleccionado.");
    }
  };

  const handleImageFileUpload = async (
    file: File | undefined,
    applyUrl: (url: string) => void,
  ) => {
    if (!file) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      applyUrl(dataUrl);
    } catch {
      applyUrl(URL.createObjectURL(file));
    }
  };

  return (
    <aside className="mx-3 mt-4 flex max-h-[82vh] flex-col rounded-2xl border border-champagne/30 bg-[#231F1B] text-marfil shadow-xl md:sticky md:top-28 md:mx-0 md:mt-0 md:w-[370px] md:shrink-0 lg:w-[400px]">
      {/* Encabezado del editor */}
      <div className="border-b border-marfil/10 px-4 py-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-champagne">
              Editor Total de Invitación
            </p>
            <p className="mt-0.5 text-[11px] text-marfil/65">
              Cualquier cambio se ve al instante en la plantilla.
            </p>
          </div>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 rounded-full border border-marfil/15 px-2.5 py-1 text-[11px] text-marfil/75 hover:border-champagne hover:text-champagne"
          >
            <RotateCcw className="h-3 w-3" />
            Restaurar
          </button>
        </div>

        {/* Barra de acciones JSON */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={handleCopyJson}
            className="inline-flex items-center gap-1 rounded-full border border-marfil/15 bg-[#181513] px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-marfil/80 hover:border-champagne"
          >
            {copiedJson ? <Check className="h-3 w-3 text-champagne" /> : <Copy className="h-3 w-3" />}
            {copiedJson ? "JSON copiado" : "Copiar JSON"}
          </button>
          <button
            type="button"
            onClick={handleDownloadJson}
            className="inline-flex items-center gap-1 rounded-full border border-marfil/15 bg-[#181513] px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-marfil/80 hover:border-champagne"
          >
            <Download className="h-3 w-3" />
            Descargar JSON
          </button>
          <button
            type="button"
            onClick={() => jsonFileRef.current?.click()}
            className="inline-flex items-center gap-1 rounded-full border border-marfil/15 bg-[#181513] px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-marfil/80 hover:border-champagne"
          >
            <FileJson className="h-3 w-3" />
            Cargar JSON
          </button>
          <input
            ref={jsonFileRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              void handleImportJson(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
        </div>
        {importError && <p className="mt-2 text-[11px] text-rose">{importError}</p>}
      </div>

      {/* Pestañas horizontales */}
      <div
        role="tablist"
        aria-label="Secciones editables de la invitación"
        className="flex gap-1 overflow-x-auto border-b border-marfil/10 bg-[#1B1815] px-3 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium transition-colors",
                active
                  ? "bg-champagne text-[#181513]"
                  : "text-marfil/70 hover:bg-marfil/8 hover:text-marfil",
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Cuerpo desplazable de campos */}
      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {/* ======================== TAB: TEXTOS ======================== */}
        {activeTab === "textos" && (
          <div className="space-y-3.5">
            <div>
              <label htmlFor="ed-etiqueta" className={labelCls}>
                Etiqueta superior (ej. Mis XV años)
              </label>
              <input
                id="ed-etiqueta"
                type="text"
                value={data.etiquetaSuperior}
                onChange={(e) =>
                  onChange((p) => ({ ...p, etiquetaSuperior: e.target.value }))
                }
                className={inputCls}
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="col-span-2">
                <label htmlFor="ed-titulo" className={labelCls}>
                  Nombre homenajeado / Pareja
                </label>
                <input
                  id="ed-titulo"
                  type="text"
                  value={data.tituloPrincipal}
                  onChange={(e) =>
                    onChange((p) => ({ ...p, tituloPrincipal: e.target.value }))
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="ed-monograma" className={labelCls}>
                  Monograma
                </label>
                <input
                  id="ed-monograma"
                  type="text"
                  value={data.monograma}
                  onChange={(e) =>
                    onChange((p) => ({ ...p, monograma: e.target.value }))
                  }
                  className={inputCls}
                />
              </div>
            </div>

            <div>
              <label htmlFor="ed-subtitulo" className={labelCls}>
                Subtítulo de portada / descripción corta
              </label>
              <input
                id="ed-subtitulo"
                type="text"
                value={data.subtituloProtagonista}
                onChange={(e) =>
                  onChange((p) => ({ ...p, subtituloProtagonista: e.target.value }))
                }
                className={inputCls}
              />
            </div>

            <div>
              <label htmlFor="ed-cita" className={labelCls}>
                Mensaje principal / cita dedicatoria
              </label>
              <textarea
                id="ed-cita"
                rows={3}
                value={data.citaDedicatoria}
                onChange={(e) =>
                  onChange((p) => ({ ...p, citaDedicatoria: e.target.value }))
                }
                className={inputCls}
              />
            </div>

            <div className="rounded-xl border border-marfil/10 bg-[#1B1815] p-3 space-y-2.5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne">
                Mensaje final de despedida
              </p>
              <div>
                <label htmlFor="ed-end-title" className={labelCls}>
                  Título final
                </label>
                <input
                  id="ed-end-title"
                  type="text"
                  value={data.agradecimientoFinal?.titulo ?? ""}
                  onChange={(e) =>
                    onChange((p) => ({
                      ...p,
                      agradecimientoFinal: {
                        titulo: e.target.value,
                        mensaje: p.agradecimientoFinal?.mensaje ?? "",
                        firma: p.agradecimientoFinal?.firma ?? p.tituloPrincipal,
                      },
                    }))
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="ed-end-msg" className={labelCls}>
                  Texto de cierre
                </label>
                <textarea
                  id="ed-end-msg"
                  rows={2}
                  value={data.agradecimientoFinal?.mensaje ?? ""}
                  onChange={(e) =>
                    onChange((p) => ({
                      ...p,
                      agradecimientoFinal: {
                        titulo: p.agradecimientoFinal?.titulo ?? "Te espero",
                        mensaje: e.target.value,
                        firma: p.agradecimientoFinal?.firma ?? p.tituloPrincipal,
                      },
                    }))
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="ed-end-sign" className={labelCls}>
                  Firma sobre fotografía final
                </label>
                <input
                  id="ed-end-sign"
                  type="text"
                  value={data.agradecimientoFinal?.firma ?? ""}
                  onChange={(e) =>
                    onChange((p) => ({
                      ...p,
                      agradecimientoFinal: {
                        titulo: p.agradecimientoFinal?.titulo ?? "Te espero",
                        mensaje: p.agradecimientoFinal?.mensaje ?? "",
                        firma: e.target.value,
                      },
                    }))
                  }
                  className={inputCls}
                />
              </div>
            </div>
          </div>
        )}

        {/* ======================== TAB: PADRES Y PADRINOS ======================== */}
        {activeTab === "familia" && (
          <div className="space-y-4">
            {/* Anfitriones / Padres */}
            <div className="rounded-xl border border-marfil/10 bg-[#1B1815] p-3 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne">
                  Padres / Anfitriones
                </span>
                <label className="inline-flex items-center gap-1.5 text-[11px] text-marfil/75">
                  <input
                    type="checkbox"
                    checked={Boolean(data.anfitriones)}
                    onChange={(e) =>
                      onChange((p) => ({
                        ...p,
                        anfitriones: e.target.checked
                          ? initialData.anfitriones ?? {
                              etiqueta: "Con el amor de mis padres",
                              nombres: ["Nombre Madre", "Nombre Padre"],
                            }
                          : undefined,
                      }))
                    }
                  />
                  Mostrar
                </label>
              </div>

              {data.anfitriones && (
                <>
                  <div>
                    <label htmlFor="ed-padres-etiqueta" className={labelCls}>
                      Etiqueta
                    </label>
                    <input
                      id="ed-padres-etiqueta"
                      type="text"
                      value={data.anfitriones.etiqueta}
                      onChange={(e) =>
                        onChange((p) => ({
                          ...p,
                          anfitriones: p.anfitriones
                            ? { ...p.anfitriones, etiqueta: e.target.value }
                            : undefined,
                        }))
                      }
                      className={inputCls}
                    />
                  </div>
                  <div className="space-y-2">
                    <span className={labelCls}>Nombres</span>
                    {data.anfitriones.nombres.map((nom, idx) => (
                      <div key={idx} className="flex items-center gap-1.5">
                        <input
                          type="text"
                          aria-label={`Nombre padre o anfitrión ${idx + 1}`}
                          value={nom}
                          onChange={(e) =>
                            onChange((p) => {
                              if (!p.anfitriones) return p;
                              const nombres = [...p.anfitriones.nombres];
                              nombres[idx] = e.target.value;
                              return { ...p, anfitriones: { ...p.anfitriones, nombres } };
                            })
                          }
                          className={inputCls}
                        />
                        {data.anfitriones && data.anfitriones.nombres.length > 1 && (
                          <button
                            type="button"
                            aria-label="Eliminar nombre"
                            onClick={() =>
                              onChange((p) => {
                                if (!p.anfitriones) return p;
                                return {
                                  ...p,
                                  anfitriones: {
                                    ...p.anfitriones,
                                    nombres: p.anfitriones.nombres.filter((_, i) => i !== idx),
                                  },
                                };
                              })
                            }
                            className="mt-1 rounded-lg border border-marfil/15 p-2 text-marfil/60 hover:text-rose"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() =>
                        onChange((p) => ({
                          ...p,
                          anfitriones: p.anfitriones
                            ? {
                                ...p.anfitriones,
                                nombres: [...p.anfitriones.nombres, "Nuevo nombre"],
                              }
                            : undefined,
                        }))
                      }
                      className="inline-flex items-center gap-1 text-[11px] text-champagne hover:underline"
                    >
                      <Plus className="h-3 w-3" />
                      Agregar padre / anfitrión
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Padrinos */}
            <div className="rounded-xl border border-marfil/10 bg-[#1B1815] p-3 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne">
                  Padrinos de Honor
                </span>
                <label className="inline-flex items-center gap-1.5 text-[11px] text-marfil/75">
                  <input
                    type="checkbox"
                    checked={Boolean(data.padrinos)}
                    onChange={(e) =>
                      onChange((p) => ({
                        ...p,
                        padrinos: e.target.checked
                          ? initialData.padrinos ?? {
                              etiqueta: "Mis padrinos de honor",
                              nombres: ["Nombre Madrina", "Nombre Padrino"],
                            }
                          : undefined,
                      }))
                    }
                  />
                  Mostrar
                </label>
              </div>

              {data.padrinos && (
                <>
                  <div>
                    <label htmlFor="ed-padrinos-etiqueta" className={labelCls}>
                      Etiqueta
                    </label>
                    <input
                      id="ed-padrinos-etiqueta"
                      type="text"
                      value={data.padrinos.etiqueta}
                      onChange={(e) =>
                        onChange((p) => ({
                          ...p,
                          padrinos: p.padrinos
                            ? { ...p.padrinos, etiqueta: e.target.value }
                            : undefined,
                        }))
                      }
                      className={inputCls}
                    />
                  </div>
                  <div className="space-y-2">
                    <span className={labelCls}>Nombres</span>
                    {data.padrinos.nombres.map((nom, idx) => (
                      <div key={idx} className="flex items-center gap-1.5">
                        <input
                          type="text"
                          aria-label={`Nombre padrino ${idx + 1}`}
                          value={nom}
                          onChange={(e) =>
                            onChange((p) => {
                              if (!p.padrinos) return p;
                              const nombres = [...p.padrinos.nombres];
                              nombres[idx] = e.target.value;
                              return { ...p, padrinos: { ...p.padrinos, nombres } };
                            })
                          }
                          className={inputCls}
                        />
                        {data.padrinos && data.padrinos.nombres.length > 1 && (
                          <button
                            type="button"
                            aria-label="Eliminar padrino"
                            onClick={() =>
                              onChange((p) => {
                                if (!p.padrinos) return p;
                                return {
                                  ...p,
                                  padrinos: {
                                    ...p.padrinos,
                                    nombres: p.padrinos.nombres.filter((_, i) => i !== idx),
                                  },
                                };
                              })
                            }
                            className="mt-1 rounded-lg border border-marfil/15 p-2 text-marfil/60 hover:text-rose"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() =>
                        onChange((p) => ({
                          ...p,
                          padrinos: p.padrinos
                            ? {
                                ...p.padrinos,
                                nombres: [...p.padrinos.nombres, "Nuevo padrino"],
                              }
                            : undefined,
                        }))
                      }
                      className="inline-flex items-center gap-1 text-[11px] text-champagne hover:underline"
                    >
                      <Plus className="h-3 w-3" />
                      Agregar padrino
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* ======================== TAB: FECHA ======================== */}
        {activeTab === "fecha" && (
          <div className="space-y-3.5">
            <p className="text-xs leading-relaxed text-marfil/70">
              Al cambiar la fecha u hora real, la cuenta regresiva, el día grande y el calendario se
              recalculan automáticamente.
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label htmlFor="ed-fecha-date" className={labelCls}>
                  Fecha del evento
                </label>
                <input
                  id="ed-fecha-date"
                  type="date"
                  value={isoParts.date}
                  onChange={(e) => {
                    const nextDate = e.target.value;
                    if (!nextDate) return;
                    const d = new Date(`${nextDate}T${isoParts.time}:00`);
                    const formatted = !Number.isNaN(d.getTime())
                      ? new Intl.DateTimeFormat("es-ES", {
                          weekday: "long",
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        }).format(d)
                      : data.fechaLegible;
                    onChange((p) => ({
                      ...p,
                      fechaIso: buildIsoWithTimezone(nextDate, isoParts.time, p.fechaIso),
                      fechaLegible:
                        formatted.charAt(0).toUpperCase() + formatted.slice(1),
                    }));
                  }}
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="ed-fecha-time" className={labelCls}>
                  Hora inicio (24h)
                </label>
                <input
                  id="ed-fecha-time"
                  type="time"
                  value={isoParts.time}
                  onChange={(e) => {
                    const nextTime = e.target.value;
                    if (!nextTime) return;
                    onChange((p) => ({
                      ...p,
                      fechaIso: buildIsoWithTimezone(isoParts.date, nextTime, p.fechaIso),
                      horaPrincipal: `${nextTime} hrs`,
                    }));
                  }}
                  className={inputCls}
                />
              </div>
            </div>

            <div>
              <label htmlFor="ed-fecha-legible" className={labelCls}>
                Texto de fecha visible
              </label>
              <input
                id="ed-fecha-legible"
                type="text"
                value={data.fechaLegible}
                onChange={(e) => onChange((p) => ({ ...p, fechaLegible: e.target.value }))}
                className={inputCls}
              />
            </div>

            <div>
              <label htmlFor="ed-hora-principal" className={labelCls}>
                Texto de hora visible
              </label>
              <input
                id="ed-hora-principal"
                type="text"
                value={data.horaPrincipal}
                onChange={(e) => onChange((p) => ({ ...p, horaPrincipal: e.target.value }))}
                className={inputCls}
              />
            </div>
          </div>
        )}

        {/* ======================== TAB: UBICACIONES ======================== */}
        {activeTab === "ubicacion" && (
          <div className="space-y-4">
            {/* Ceremonia */}
            <div className="rounded-xl border border-marfil/10 bg-[#1B1815] p-3 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne">
                  Ceremonia / Misa
                </span>
                <label className="inline-flex items-center gap-1.5 text-[11px] text-marfil/75">
                  <input
                    type="checkbox"
                    checked={Boolean(data.ceremonia)}
                    onChange={(e) =>
                      onChange((p) => ({
                        ...p,
                        ceremonia: e.target.checked
                          ? initialData.ceremonia ?? {
                              lugar: p.ubicacion.recinto,
                              direccion: p.ubicacion.direccion,
                              hora: p.horaPrincipal,
                              mapsUrl: p.ubicacion.mapsUrl,
                              wazeUrl: p.ubicacion.wazeUrl,
                            }
                          : undefined,
                      }))
                    }
                  />
                  Mostrar
                </label>
              </div>
              {data.ceremonia && (
                <>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="col-span-2">
                      <label className={labelCls}>Lugar ceremonia</label>
                      <input
                        type="text"
                        value={data.ceremonia.lugar}
                        onChange={(e) =>
                          onChange((p) => ({
                            ...p,
                            ceremonia: p.ceremonia
                              ? { ...p.ceremonia, lugar: e.target.value }
                              : undefined,
                          }))
                        }
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Hora</label>
                      <input
                        type="text"
                        value={data.ceremonia.hora}
                        onChange={(e) =>
                          onChange((p) => ({
                            ...p,
                            ceremonia: p.ceremonia
                              ? { ...p.ceremonia, hora: e.target.value }
                              : undefined,
                          }))
                        }
                        className={inputCls}
                      />
                    </div>
                  </div>
                  <div>
                    <label className={labelCls}>Dirección</label>
                    <input
                      type="text"
                      value={data.ceremonia.direccion}
                      onChange={(e) =>
                        onChange((p) => ({
                          ...p,
                          ceremonia: p.ceremonia
                            ? { ...p.ceremonia, direccion: e.target.value }
                            : undefined,
                        }))
                      }
                      className={inputCls}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className={labelCls}>Link Google Maps</label>
                      <input
                        type="url"
                        value={data.ceremonia.mapsUrl}
                        onChange={(e) =>
                          onChange((p) => ({
                            ...p,
                            ceremonia: p.ceremonia
                              ? { ...p.ceremonia, mapsUrl: e.target.value }
                              : undefined,
                          }))
                        }
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Link Waze</label>
                      <input
                        type="url"
                        value={data.ceremonia.wazeUrl ?? ""}
                        onChange={(e) =>
                          onChange((p) => ({
                            ...p,
                            ceremonia: p.ceremonia
                              ? { ...p.ceremonia, wazeUrl: e.target.value }
                              : undefined,
                          }))
                        }
                        className={inputCls}
                      />
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Recepción */}
            <div className="rounded-xl border border-marfil/10 bg-[#1B1815] p-3 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne">
                  Recepción / Fiesta
                </span>
                <label className="inline-flex items-center gap-1.5 text-[11px] text-marfil/75">
                  <input
                    type="checkbox"
                    checked={Boolean(data.recepcion)}
                    onChange={(e) =>
                      onChange((p) => ({
                        ...p,
                        recepcion: e.target.checked
                          ? initialData.recepcion ?? {
                              lugar: p.ubicacion.recinto,
                              direccion: p.ubicacion.direccion,
                              hora: p.horaPrincipal,
                              mapsUrl: p.ubicacion.mapsUrl,
                              wazeUrl: p.ubicacion.wazeUrl,
                            }
                          : undefined,
                      }))
                    }
                  />
                  Mostrar
                </label>
              </div>
              {data.recepcion && (
                <>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="col-span-2">
                      <label className={labelCls}>Salón / Recepción</label>
                      <input
                        type="text"
                        value={data.recepcion.lugar}
                        onChange={(e) =>
                          onChange((p) => ({
                            ...p,
                            recepcion: p.recepcion
                              ? { ...p.recepcion, lugar: e.target.value }
                              : undefined,
                          }))
                        }
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Hora</label>
                      <input
                        type="text"
                        value={data.recepcion.hora}
                        onChange={(e) =>
                          onChange((p) => ({
                            ...p,
                            recepcion: p.recepcion
                              ? { ...p.recepcion, hora: e.target.value }
                              : undefined,
                          }))
                        }
                        className={inputCls}
                      />
                    </div>
                  </div>
                  <div>
                    <label className={labelCls}>Dirección</label>
                    <input
                      type="text"
                      value={data.recepcion.direccion}
                      onChange={(e) =>
                        onChange((p) => ({
                          ...p,
                          recepcion: p.recepcion
                            ? { ...p.recepcion, direccion: e.target.value }
                            : undefined,
                        }))
                      }
                      className={inputCls}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className={labelCls}>Link Google Maps</label>
                      <input
                        type="url"
                        value={data.recepcion.mapsUrl}
                        onChange={(e) =>
                          onChange((p) => ({
                            ...p,
                            recepcion: p.recepcion
                              ? { ...p.recepcion, mapsUrl: e.target.value }
                              : undefined,
                          }))
                        }
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Link Waze</label>
                      <input
                        type="url"
                        value={data.recepcion.wazeUrl ?? ""}
                        onChange={(e) =>
                          onChange((p) => ({
                            ...p,
                            recepcion: p.recepcion
                              ? { ...p.recepcion, wazeUrl: e.target.value }
                              : undefined,
                          }))
                        }
                        className={inputCls}
                      />
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Ubicación general */}
            <div className="rounded-xl border border-marfil/10 bg-[#1B1815] p-3 space-y-2.5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne">
                Ubicación principal general
              </p>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label htmlFor="ed-recinto" className={labelCls}>
                    Recinto
                  </label>
                  <input
                    id="ed-recinto"
                    type="text"
                    value={data.ubicacion.recinto}
                    onChange={(e) =>
                      onChange((p) => ({
                        ...p,
                        ubicacion: { ...p.ubicacion, recinto: e.target.value },
                      }))
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="ed-ciudad" className={labelCls}>
                    Ciudad
                  </label>
                  <input
                    id="ed-ciudad"
                    type="text"
                    value={data.ubicacion.ciudad}
                    onChange={(e) =>
                      onChange((p) => ({
                        ...p,
                        ubicacion: { ...p.ubicacion, ciudad: e.target.value },
                      }))
                    }
                    className={inputCls}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="ed-direccion" className={labelCls}>
                  Dirección
                </label>
                <input
                  id="ed-direccion"
                  type="text"
                  value={data.ubicacion.direccion}
                  onChange={(e) =>
                    onChange((p) => ({
                      ...p,
                      ubicacion: { ...p.ubicacion, direccion: e.target.value },
                    }))
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="ed-referencia" className={labelCls}>
                  Referencia / Nota de llegada
                </label>
                <input
                  id="ed-referencia"
                  type="text"
                  value={data.ubicacion.referencia}
                  onChange={(e) =>
                    onChange((p) => ({
                      ...p,
                      ubicacion: { ...p.ubicacion, referencia: e.target.value },
                    }))
                  }
                  className={inputCls}
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label htmlFor="ed-maps" className={labelCls}>
                    Google Maps URL
                  </label>
                  <input
                    id="ed-maps"
                    type="url"
                    value={data.ubicacion.mapsUrl}
                    onChange={(e) =>
                      onChange((p) => ({
                        ...p,
                        ubicacion: { ...p.ubicacion, mapsUrl: e.target.value },
                      }))
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="ed-waze" className={labelCls}>
                    Waze URL
                  </label>
                  <input
                    id="ed-waze"
                    type="url"
                    value={data.ubicacion.wazeUrl ?? ""}
                    onChange={(e) =>
                      onChange((p) => ({
                        ...p,
                        ubicacion: { ...p.ubicacion, wazeUrl: e.target.value },
                      }))
                    }
                    className={inputCls}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ======================== TAB: MÚSICA ======================== */}
        {activeTab === "musica" && (
          <div className="space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne">
                Música de la invitación
              </span>
              <label className="inline-flex items-center gap-1.5 text-[11px] text-marfil/75">
                <input
                  type="checkbox"
                  checked={Boolean(data.audioOpcional)}
                  onChange={(e) =>
                    onChange((p) => ({
                      ...p,
                      audioOpcional: e.target.checked
                        ? initialData.audioOpcional ?? {
                            tituloPista: "Melodía especial",
                            interprete: "Orquesta",
                            audioUrl: "",
                            portadaUrl: resolveMediaUrl(p.fotografias.portada),
                          }
                        : undefined,
                    }))
                  }
                />
                Habilitar reproductor
              </label>
            </div>

            {data.audioOpcional && (
              <>
                <div>
                  <label htmlFor="ed-song-title" className={labelCls}>
                    Título de la canción
                  </label>
                  <input
                    id="ed-song-title"
                    type="text"
                    value={data.audioOpcional.tituloPista}
                    onChange={(e) =>
                      onChange((p) => ({
                        ...p,
                        audioOpcional: p.audioOpcional
                          ? { ...p.audioOpcional, tituloPista: e.target.value }
                          : undefined,
                      }))
                    }
                    className={inputCls}
                  />
                </div>

                <div>
                  <label htmlFor="ed-song-artist" className={labelCls}>
                    Artista o intérprete
                  </label>
                  <input
                    id="ed-song-artist"
                    type="text"
                    value={data.audioOpcional.interprete}
                    onChange={(e) =>
                      onChange((p) => ({
                        ...p,
                        audioOpcional: p.audioOpcional
                          ? { ...p.audioOpcional, interprete: e.target.value }
                          : undefined,
                      }))
                    }
                    className={inputCls}
                  />
                </div>

                {/* Audio real URL o subida local MP3/M4A/WAV */}
                <div className="rounded-xl border border-marfil/10 bg-[#1B1815] p-3 space-y-2">
                  <label htmlFor="ed-audio-url" className={labelCls}>
                    Archivo MP3 o URL de audio
                  </label>
                  <input
                    id="ed-audio-url"
                    type="text"
                    placeholder="https://.../cancion.mp3 o sube un archivo"
                    value={data.audioOpcional.audioUrl ?? ""}
                    onChange={(e) =>
                      onChange((p) => ({
                        ...p,
                        audioOpcional: p.audioOpcional
                          ? { ...p.audioOpcional, audioUrl: e.target.value }
                          : undefined,
                      }))
                    }
                    className={inputCls}
                  />
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-champagne/40 bg-[#26221E] px-3 py-1.5 text-[11px] text-champagne hover:bg-champagne/15">
                      <Upload className="h-3.5 w-3.5" />
                      Subir MP3 / audio local
                      <input
                        type="file"
                        accept="audio/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const localAudioUrl = URL.createObjectURL(file);
                          onChange((p) => ({
                            ...p,
                            audioOpcional: p.audioOpcional
                              ? { ...p.audioOpcional, audioUrl: localAudioUrl }
                              : undefined,
                          }));
                          e.target.value = "";
                        }}
                      />
                    </label>
                    {data.audioOpcional.audioUrl && (
                      <button
                        type="button"
                        onClick={() =>
                          onChange((p) => ({
                            ...p,
                            audioOpcional: p.audioOpcional
                              ? { ...p.audioOpcional, audioUrl: "" }
                              : undefined,
                          }))
                        }
                        className="text-[11px] text-marfil/60 underline hover:text-rose"
                      >
                        Quitar audio
                      </button>
                    )}
                  </div>
                </div>

                {/* Carátula de la canción */}
                <div className="rounded-xl border border-marfil/10 bg-[#1B1815] p-3 space-y-2">
                  <label htmlFor="ed-song-cover" className={labelCls}>
                    Portada del reproductor (URL o imagen)
                  </label>
                  <div className="flex items-center gap-2.5">
                    {data.audioOpcional.portadaUrl && (
                      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-marfil/15">
                        <Image
                          src={data.audioOpcional.portadaUrl}
                          alt="Portada musical"
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </div>
                    )}
                    <input
                      id="ed-song-cover"
                      type="text"
                      value={data.audioOpcional.portadaUrl ?? ""}
                      onChange={(e) =>
                        onChange((p) => ({
                          ...p,
                          audioOpcional: p.audioOpcional
                            ? { ...p.audioOpcional, portadaUrl: e.target.value }
                            : undefined,
                        }))
                      }
                      className={inputCls}
                    />
                  </div>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-marfil/20 px-3 py-1 text-[11px] text-marfil/80 hover:border-champagne">
                    <Upload className="h-3 w-3" />
                    Cambiar carátula desde archivo
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        void handleImageFileUpload(e.target.files?.[0], (url) => {
                          onChange((p) => ({
                            ...p,
                            audioOpcional: p.audioOpcional
                              ? { ...p.audioOpcional, portadaUrl: url }
                              : undefined,
                          }));
                        });
                        e.target.value = "";
                      }}
                    />
                  </label>
                </div>
              </>
            )}
          </div>
        )}

        {/* ======================== TAB: FOTOS Y GALERÍA ======================== */}
        {activeTab === "fotos" && (
          <div className="space-y-4">
            {/* Portada, Secundaria, Cierre */}
            {(
              [
                { key: "portada", label: "Foto principal / portada" },
                { key: "secundaria", label: "Foto secundaria / respaldo" },
                { key: "cierre", label: "Foto final de despedida" },
              ] as const
            ).map((slot) => {
              const asset: MediaAsset =
                data.fotografias[slot.key] ?? data.fotografias.portada;
              return (
                <div
                  key={slot.key}
                  className="rounded-xl border border-marfil/10 bg-[#1B1815] p-3 space-y-2"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne">
                    {slot.label}
                  </p>
                  <div className="flex items-center gap-2.5">
                    <div className="relative h-14 w-12 shrink-0 overflow-hidden rounded-lg border border-marfil/15 bg-obsidian">
                      <Image
                        src={resolveMediaUrl(asset)}
                        alt={asset.alt || slot.label}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <input
                        type="text"
                        placeholder="URL o ruta /images/..."
                        value={asset.src}
                        onChange={(e) => {
                          const src = e.target.value;
                          onChange((p) => ({
                            ...p,
                            fotografias: {
                              ...p.fotografias,
                              [slot.key]: {
                                ...(p.fotografias[slot.key] ?? asset),
                                cloudinaryPublicId: undefined,
                                src,
                              },
                            },
                          }));
                        }}
                        className={inputCls}
                      />
                      <input
                        type="text"
                        placeholder="Descripción / texto alternativo"
                        value={asset.alt ?? ""}
                        onChange={(e) => {
                          const alt = e.target.value;
                          onChange((p) => ({
                            ...p,
                            fotografias: {
                              ...p.fotografias,
                              [slot.key]: { ...(p.fotografias[slot.key] ?? asset), alt },
                            },
                          }));
                        }}
                        className={inputCls}
                      />
                    </div>
                  </div>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-champagne/40 bg-[#26221E] px-3 py-1 text-[11px] text-champagne hover:bg-champagne/15">
                    <Upload className="h-3 w-3" />
                    Subir imagen desde archivo
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        void handleImageFileUpload(file, (url) => {
                          onChange((p) => ({
                            ...p,
                            fotografias: {
                              ...p.fotografias,
                              [slot.key]: {
                                ...(p.fotografias[slot.key] ?? asset),
                                cloudinaryPublicId: undefined,
                                src: url,
                                alt: p.fotografias[slot.key]?.alt || file?.name || slot.label,
                              },
                            },
                          }));
                        });
                        e.target.value = "";
                      }}
                    />
                  </label>
                </div>
              );
            })}

            {/* Galería completa (Carrusel) */}
            <div className="rounded-xl border border-marfil/10 bg-[#1B1815] p-3 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne">
                  Galería / Carrusel ({data.fotografias.galeria.length})
                </p>
                <div className="flex gap-1.5">
                  <label className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-champagne px-2.5 py-1 text-[10px] font-semibold text-[#181513]">
                    <Plus className="h-3 w-3" />
                    Subir foto
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      onChange={(e) => {
                        const files = Array.from(e.target.files ?? []);
                        files.forEach((f) => {
                          void handleImageFileUpload(f, (url) => {
                            onChange((p) => ({
                              ...p,
                              fotografias: {
                                ...p.fotografias,
                                galeria: [
                                  ...p.fotografias.galeria,
                                  {
                                    id: `custom-${Date.now()}-${Math.random()}`,
                                    tipo: "image",
                                    src: url,
                                    alt: f.name.replace(/\.[^.]+$/, ""),
                                  },
                                ],
                              },
                            }));
                          });
                        });
                        e.target.value = "";
                      }}
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      onChange((p) => ({
                        ...p,
                        fotografias: {
                          ...p.fotografias,
                          galeria: [
                            ...p.fotografias.galeria,
                            {
                              id: `url-${Date.now()}`,
                              tipo: "image",
                              src: p.fotografias.portada.src,
                              alt: `Fotografía ${p.fotografias.galeria.length + 1}`,
                            },
                          ],
                        },
                      }))
                    }
                    className="inline-flex items-center gap-1 rounded-full border border-marfil/20 px-2.5 py-1 text-[10px] text-marfil/85 hover:border-champagne"
                  >
                    + Por URL
                  </button>
                </div>
              </div>

              <div className="space-y-2.5">
                {data.fotografias.galeria.map((item, idx) => (
                  <div
                    key={item.id}
                    className="rounded-lg border border-marfil/10 bg-[#141210] p-2.5 space-y-2"
                  >
                    <div className="flex items-center gap-2">
                      <div className="relative h-12 w-10 shrink-0 overflow-hidden rounded bg-obsidian">
                        <Image
                          src={resolveMediaUrl(item)}
                          alt={item.alt || `Foto ${idx + 1}`}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1 space-y-1">
                        <input
                          type="text"
                          aria-label={`URL foto galería ${idx + 1}`}
                          value={item.src}
                          onChange={(e) => {
                            const src = e.target.value;
                            onChange((p) => {
                              const next = [...p.fotografias.galeria];
                              next[idx] = { ...next[idx], cloudinaryPublicId: undefined, src };
                              return {
                                ...p,
                                fotografias: { ...p.fotografias, galeria: next },
                              };
                            });
                          }}
                          className={inputCls}
                        />
                        <input
                          type="text"
                          aria-label={`Título foto galería ${idx + 1}`}
                          placeholder="Pie de fotografía"
                          value={item.alt ?? ""}
                          onChange={(e) => {
                            const alt = e.target.value;
                            onChange((p) => {
                              const next = [...p.fotografias.galeria];
                              next[idx] = { ...next[idx], alt };
                              return {
                                ...p,
                                fotografias: { ...p.fotografias, galeria: next },
                              };
                            });
                          }}
                          className={inputCls}
                        />
                      </div>
                      <button
                        type="button"
                        aria-label={`Eliminar fotografía ${idx + 1}`}
                        onClick={() =>
                          onChange((p) => ({
                            ...p,
                            fotografias: {
                              ...p.fotografias,
                              galeria: p.fotografias.galeria.filter((_, i) => i !== idx),
                            },
                          }))
                        }
                        className="rounded-lg border border-marfil/15 p-2 text-marfil/60 hover:text-rose"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <label className="inline-flex cursor-pointer items-center gap-1 text-[10px] text-champagne hover:underline">
                      <Upload className="h-3 w-3" />
                      Reemplazar archivo
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          void handleImageFileUpload(e.target.files?.[0], (url) => {
                            onChange((p) => {
                              const next = [...p.fotografias.galeria];
                              next[idx] = { ...next[idx], cloudinaryPublicId: undefined, src: url };
                              return {
                                ...p,
                                fotografias: { ...p.fotografias, galeria: next },
                              };
                            });
                          });
                          e.target.value = "";
                        }}
                      />
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ======================== TAB: QR, REGALOS, VESTIMENTA, ITINERARIO, RSVP ======================== */}
        {activeTab === "regalos" && (
          <div className="space-y-4">
            {/* Mesa de regalos y QR */}
            <div className="rounded-xl border border-marfil/10 bg-[#1B1815] p-3 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne">
                  Mesa de Regalos &amp; QR
                </span>
                <label className="inline-flex items-center gap-1.5 text-[11px] text-marfil/75">
                  <input
                    type="checkbox"
                    checked={Boolean(data.mesaRegalos?.habilitada)}
                    onChange={(e) =>
                      onChange((p) => ({
                        ...p,
                        mesaRegalos: {
                          habilitada: e.target.checked,
                          mensajePrincipal:
                            p.mesaRegalos?.mensajePrincipal ??
                            "Tu presencia es mi mejor regalo, pero si deseas tener un detalle conmigo puedes hacerlo aquí.",
                          mensajeModal:
                            p.mesaRegalos?.mensajeModal ??
                            "Escanea el código QR o utiliza los datos de cuenta.",
                          qrImagenUrl: p.mesaRegalos?.qrImagenUrl ?? "",
                          datosBancarios: p.mesaRegalos?.datosBancarios ?? {
                            banco: "Banco configurable",
                            titular: p.tituloPrincipal,
                            numeroCuenta: "000-0000000-0",
                            moneda: "Bs. / USD",
                          },
                        },
                      }))
                    }
                  />
                  Habilitada
                </label>
              </div>

              {data.mesaRegalos && (
                <>
                  <div>
                    <label htmlFor="ed-gift-msg" className={labelCls}>
                      Mensaje de invitación al regalo
                    </label>
                    <textarea
                      id="ed-gift-msg"
                      rows={2}
                      value={data.mesaRegalos.mensajePrincipal}
                      onChange={(e) =>
                        onChange((p) => ({
                          ...p,
                          mesaRegalos: p.mesaRegalos
                            ? { ...p.mesaRegalos, mensajePrincipal: e.target.value }
                            : undefined,
                        }))
                      }
                      className={inputCls}
                    />
                  </div>

                  <div>
                    <label htmlFor="ed-gift-modal-msg" className={labelCls}>
                      Nota dentro de la ventana QR
                    </label>
                    <input
                      id="ed-gift-modal-msg"
                      type="text"
                      value={data.mesaRegalos.mensajeModal}
                      onChange={(e) =>
                        onChange((p) => ({
                          ...p,
                          mesaRegalos: p.mesaRegalos
                            ? { ...p.mesaRegalos, mensajeModal: e.target.value }
                            : undefined,
                        }))
                      }
                      className={inputCls}
                    />
                  </div>

                  {/* Imagen QR */}
                  <div className="space-y-1.5">
                    <label htmlFor="ed-qr-url" className={labelCls}>
                      Imagen del código QR (archivo o URL)
                    </label>
                    <div className="flex items-center gap-2">
                      {data.mesaRegalos.qrImagenUrl && (
                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-marfil/20 bg-white">
                          <Image
                            src={data.mesaRegalos.qrImagenUrl}
                            alt="Vista previa QR"
                            fill
                            sizes="48px"
                            className="object-contain"
                          />
                        </div>
                      )}
                      <input
                        id="ed-qr-url"
                        type="text"
                        placeholder="https://... o sube imagen QR"
                        value={data.mesaRegalos.qrImagenUrl ?? ""}
                        onChange={(e) =>
                          onChange((p) => ({
                            ...p,
                            mesaRegalos: p.mesaRegalos
                              ? { ...p.mesaRegalos, qrImagenUrl: e.target.value }
                              : undefined,
                          }))
                        }
                        className={inputCls}
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-champagne/40 bg-[#26221E] px-3 py-1 text-[11px] text-champagne hover:bg-champagne/15">
                        <Upload className="h-3 w-3" />
                        Subir imagen QR
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            void handleImageFileUpload(e.target.files?.[0], (url) => {
                              onChange((p) => ({
                                ...p,
                                mesaRegalos: p.mesaRegalos
                                  ? { ...p.mesaRegalos, qrImagenUrl: url }
                                  : undefined,
                              }));
                            });
                            e.target.value = "";
                          }}
                        />
                      </label>
                      {data.mesaRegalos.qrImagenUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            onChange((p) => ({
                              ...p,
                              mesaRegalos: p.mesaRegalos
                                ? { ...p.mesaRegalos, qrImagenUrl: "" }
                                : undefined,
                            }))
                          }
                          className="text-[11px] text-marfil/60 underline hover:text-rose"
                        >
                          Quitar QR
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Datos bancarios */}
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <div>
                      <label className={labelCls}>Banco / Billetera</label>
                      <input
                        type="text"
                        value={data.mesaRegalos.datosBancarios?.banco ?? ""}
                        onChange={(e) =>
                          onChange((p) => ({
                            ...p,
                            mesaRegalos: p.mesaRegalos
                              ? {
                                  ...p.mesaRegalos,
                                  datosBancarios: {
                                    banco: e.target.value,
                                    titular: p.mesaRegalos.datosBancarios?.titular ?? "",
                                    numeroCuenta: p.mesaRegalos.datosBancarios?.numeroCuenta ?? "",
                                    moneda: p.mesaRegalos.datosBancarios?.moneda ?? "Bs. / USD",
                                  },
                                }
                              : undefined,
                          }))
                        }
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Titular</label>
                      <input
                        type="text"
                        value={data.mesaRegalos.datosBancarios?.titular ?? ""}
                        onChange={(e) =>
                          onChange((p) => ({
                            ...p,
                            mesaRegalos: p.mesaRegalos
                              ? {
                                  ...p.mesaRegalos,
                                  datosBancarios: {
                                    banco: p.mesaRegalos.datosBancarios?.banco ?? "",
                                    titular: e.target.value,
                                    numeroCuenta: p.mesaRegalos.datosBancarios?.numeroCuenta ?? "",
                                    moneda: p.mesaRegalos.datosBancarios?.moneda ?? "Bs. / USD",
                                  },
                                }
                              : undefined,
                          }))
                        }
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>N.° de cuenta</label>
                      <input
                        type="text"
                        value={data.mesaRegalos.datosBancarios?.numeroCuenta ?? ""}
                        onChange={(e) =>
                          onChange((p) => ({
                            ...p,
                            mesaRegalos: p.mesaRegalos
                              ? {
                                  ...p.mesaRegalos,
                                  datosBancarios: {
                                    banco: p.mesaRegalos.datosBancarios?.banco ?? "",
                                    titular: p.mesaRegalos.datosBancarios?.titular ?? "",
                                    numeroCuenta: e.target.value,
                                    moneda: p.mesaRegalos.datosBancarios?.moneda ?? "Bs. / USD",
                                  },
                                }
                              : undefined,
                          }))
                        }
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Moneda</label>
                      <input
                        type="text"
                        value={data.mesaRegalos.datosBancarios?.moneda ?? ""}
                        onChange={(e) =>
                          onChange((p) => ({
                            ...p,
                            mesaRegalos: p.mesaRegalos
                              ? {
                                  ...p.mesaRegalos,
                                  datosBancarios: {
                                    banco: p.mesaRegalos.datosBancarios?.banco ?? "",
                                    titular: p.mesaRegalos.datosBancarios?.titular ?? "",
                                    numeroCuenta: p.mesaRegalos.datosBancarios?.numeroCuenta ?? "",
                                    moneda: e.target.value,
                                  },
                                }
                              : undefined,
                          }))
                        }
                        className={inputCls}
                      />
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Código de Vestimenta */}
            <div className="rounded-xl border border-marfil/10 bg-[#1B1815] p-3 space-y-2.5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne">
                Código de Vestimenta
              </p>
              <div>
                <label className={labelCls}>Etiqueta (ej. Formal Elegante)</label>
                <input
                  type="text"
                  value={data.vestimenta.etiqueta}
                  onChange={(e) =>
                    onChange((p) => ({
                      ...p,
                      vestimenta: { ...p.vestimenta, etiqueta: e.target.value },
                    }))
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Indicación</label>
                <textarea
                  rows={2}
                  value={data.vestimenta.indicacion}
                  onChange={(e) =>
                    onChange((p) => ({
                      ...p,
                      vestimenta: { ...p.vestimenta, indicacion: e.target.value },
                    }))
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Colores reservados / restricción</label>
                <input
                  type="text"
                  value={data.vestimenta.restricciones ?? ""}
                  onChange={(e) =>
                    onChange((p) => ({
                      ...p,
                      vestimenta: { ...p.vestimenta, restricciones: e.target.value },
                    }))
                  }
                  className={inputCls}
                />
              </div>
            </div>

            {/* Itinerario */}
            <div className="rounded-xl border border-marfil/10 bg-[#1B1815] p-3 space-y-2.5">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne">
                  Itinerario ({data.itinerario.length})
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onChange((p) => ({
                      ...p,
                      itinerario: [
                        ...p.itinerario,
                        {
                          hora: "21:00 hrs",
                          titulo: "Nuevo momento",
                          lugar: p.ubicacion.recinto,
                          icono: "fiesta",
                        },
                      ],
                    }))
                  }
                  className="inline-flex items-center gap-1 rounded-full border border-champagne/40 px-2.5 py-0.5 text-[10px] text-champagne"
                >
                  <Plus className="h-3 w-3" />
                  Agregar
                </button>
              </div>
              <div className="space-y-2">
                {data.itinerario.map((act, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-marfil/10 bg-[#141210] p-2 space-y-1.5"
                  >
                    <div className="grid grid-cols-3 gap-1.5">
                      <input
                        type="text"
                        placeholder="Hora"
                        value={act.hora}
                        onChange={(e) =>
                          onChange((p) => {
                            const next = [...p.itinerario];
                            next[idx] = { ...next[idx], hora: e.target.value };
                            return { ...p, itinerario: next };
                          })
                        }
                        className={inputCls}
                      />
                      <select
                        value={act.icono ?? "ceremonia"}
                        onChange={(e) =>
                          onChange((p) => {
                            const next = [...p.itinerario];
                            next[idx] = {
                              ...next[idx],
                              icono: e.target.value as NonNullable<
                                InvitationContentData["itinerario"][number]["icono"]
                              >,
                            };
                            return { ...p, itinerario: next };
                          })
                        }
                        className={inputCls}
                      >
                        {ITINERARY_ICON_OPTIONS.map((ic) => (
                          <option key={ic} value={ic}>
                            {ic}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() =>
                          onChange((p) => ({
                            ...p,
                            itinerario: p.itinerario.filter((_, i) => i !== idx),
                          }))
                        }
                        className="mt-1 rounded-lg border border-marfil/15 text-[10px] text-marfil/65 hover:text-rose"
                      >
                        Quitar
                      </button>
                    </div>
                    <input
                      type="text"
                      placeholder="Título actividad"
                      value={act.titulo}
                      onChange={(e) =>
                        onChange((p) => {
                          const next = [...p.itinerario];
                          next[idx] = { ...next[idx], titulo: e.target.value };
                          return { ...p, itinerario: next };
                        })
                      }
                      className={inputCls}
                    />
                    <input
                      type="text"
                      placeholder="Lugar"
                      value={act.lugar}
                      onChange={(e) =>
                        onChange((p) => {
                          const next = [...p.itinerario];
                          next[idx] = { ...next[idx], lugar: e.target.value };
                          return { ...p, itinerario: next };
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* RSVP + Secciones Visibles */}
            <div className="rounded-xl border border-marfil/10 bg-[#1B1815] p-3 space-y-2.5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne">
                Confirmación RSVP &amp; Secciones visibles
              </p>
              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-2">
                  <label className={labelCls}>Texto fecha límite</label>
                  <input
                    type="text"
                    value={data.rsvpConfig.fechaLimiteTexto}
                    onChange={(e) =>
                      onChange((p) => ({
                        ...p,
                        rsvpConfig: { ...p.rsvpConfig, fechaLimiteTexto: e.target.value },
                      }))
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Máx pases</label>
                  <input
                    type="number"
                    min={1}
                    max={15}
                    value={data.rsvpConfig.maxPasesEjemplo}
                    onChange={(e) =>
                      onChange((p) => ({
                        ...p,
                        rsvpConfig: {
                          ...p.rsvpConfig,
                          maxPasesEjemplo: Math.max(1, Number(e.target.value) || 1),
                        },
                      }))
                    }
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-1.5 pt-2">
                {ALL_SECTIONS.map((sec) => (
                  <label
                    key={sec.key}
                    className="flex items-center gap-1.5 rounded-lg bg-[#141210] px-2 py-1.5 text-[10px] text-marfil/80"
                  >
                    <input
                      type="checkbox"
                      checked={activeSections.includes(sec.key)}
                      onChange={() => toggleSection(sec.key)}
                    />
                    <span className="truncate">{sec.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
