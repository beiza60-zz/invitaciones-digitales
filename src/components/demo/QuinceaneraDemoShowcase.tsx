"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  Check,
  Clock,
  MapPin,
  Monitor,
  Navigation,
  RotateCcw,
  Smartphone,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { QUINCEANERA_DEMO_DATA } from "@/data/demo-showcase";
import { cn } from "@/lib/utils";

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(targetIso: string): CountdownState {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export function QuinceaneraDemoShowcase() {
  const [viewportMode, setViewportMode] = useState<"desktop" | "mobile">("mobile");
  const [isOpened, setIsOpened] = useState(false);
  const [musicActive, setMusicActive] = useState(false);
  const [countdown, setCountdown] = useState<CountdownState>({
    days: 205,
    hours: 6,
    minutes: 0,
    seconds: 0,
  });

  // Estado interactivo del RSVP demostrativo
  const [guestName, setGuestName] = useState("");
  const [attending, setAttending] = useState<"si" | "no">("si");
  const [passes, setPasses] = useState("2");
  const [songNote, setSongNote] = useState("");
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);

  useEffect(() => {
    const sync = () => setCountdown(getTimeLeft(QUINCEANERA_DEMO_DATA.fechaIso));
    sync();
    const timer = window.setInterval(sync, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;
    setRsvpSubmitted(true);
  };

  const resetCover = () => {
    setIsOpened(false);
    setRsvpSubmitted(false);
  };

  return (
    <section
      id="experiencia-xv"
      className="relative overflow-hidden bg-obsidian py-20 text-ink-light sm:py-28"
    >
      {/* Aura cálida en fondo oscuro */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 left-1/2 h-[480px] w-[760px] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Cabecera de presentación */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-gold-soft">
              Presentación Insignia · XV Años
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-ink-light sm:text-5xl">
              Valentina ·{" "}
              <span className="italic text-gold-soft">Experiencia Digital Viva</span>
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-light/70 sm:text-base">
              Explora la invitación tal como la recibe un invitado: abre el sello editorial,
              alterna entre formato móvil y escritorio, observa la cuenta regresiva real y
              prueba la confirmación de asistencia.
            </p>
          </div>

          {/* Controles de revisión: Móvil / Escritorio + Reiniciar portada */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex rounded-full border border-gold-soft/25 bg-charcoal p-1">
              <button
                type="button"
                onClick={() => setViewportMode("mobile")}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all",
                  viewportMode === "mobile"
                    ? "bg-gold text-obsidian"
                    : "text-ink-light/75 hover:text-ink-light",
                )}
              >
                <Smartphone className="h-3.5 w-3.5" />
                Móvil (390px)
              </button>
              <button
                type="button"
                onClick={() => setViewportMode("desktop")}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all",
                  viewportMode === "desktop"
                    ? "bg-gold text-obsidian"
                    : "text-ink-light/75 hover:text-ink-light",
                )}
              >
                <Monitor className="h-3.5 w-3.5" />
                Escritorio
              </button>
            </div>

            {isOpened && (
              <button
                type="button"
                onClick={resetCover}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2.5 text-xs text-ink-light/80 transition-colors hover:border-gold-soft hover:text-gold-soft"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Cerrar sello
              </button>
            )}
          </div>
        </div>

        {/* Marco adaptable de la invitación */}
        <div className="mt-12 flex justify-center">
          <motion.div
            layout
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "relative w-full overflow-hidden border border-gold-soft/25 bg-ivory text-ink shadow-[0_40px_100px_-30px_rgba(0,0,0,0.8)]",
              viewportMode === "mobile"
                ? "max-w-[398px] rounded-[2.75rem] ring-8 ring-charcoal"
                : "max-w-5xl rounded-[2rem]",
            )}
          >
            {/* Barra superior sutil de la invitación */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-ink/8 bg-ivory/90 px-5 py-3 backdrop-blur-md">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
                valentina-xv.invitaciones.digital
              </span>
              <button
                type="button"
                onClick={() => setMusicActive((prev) => !prev)}
                aria-label={musicActive ? "Silenciar ambiente" : "Activar ambiente"}
                className="inline-flex items-center gap-1.5 rounded-full border border-ink/12 bg-alabaster px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-ink-secondary transition-colors hover:border-gold"
              >
                {musicActive ? (
                  <>
                    <Volume2 className="h-3 w-3 text-gold-deep" />
                    Vals · On
                  </>
                ) : (
                  <>
                    <VolumeX className="h-3 w-3 text-ink-muted" />
                    Música
                  </>
                )}
              </button>
            </div>

            <AnimatePresence mode="wait">
              {!isOpened ? (
                /* PORTADA ANIMADA DE APERTURA */
                <motion.div
                  key="cover"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.45 }}
                  className="relative flex min-h-[600px] flex-col items-center justify-between bg-ivory px-7 py-14 text-center"
                >
                  <div className="space-y-2">
                    <p className="text-[10px] uppercase tracking-[0.34em] text-gold-deep">
                      Estás cordialmente invitado
                    </p>
                    <p className="font-mono text-[11px] text-ink-muted">
                      19 · JUNIO · 2027
                    </p>
                  </div>

                  {/* Sello y Monograma Editorial */}
                  <div className="my-8 flex flex-col items-center">
                    <motion.div
                      initial={{ scale: 0.94, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.7 }}
                      className="relative flex h-36 w-36 items-center justify-center rounded-full border border-gold/45 bg-cream/65 shadow-inner"
                    >
                      <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full border border-gold/30 bg-alabaster">
                        <span className="font-serif text-5xl font-normal italic text-gold-deep">
                          V
                        </span>
                        <span className="mt-0.5 text-[9px] uppercase tracking-[0.3em] text-ink-muted">
                          XV Años
                        </span>
                      </div>
                    </motion.div>

                    <h3 className="mt-8 font-serif text-4xl font-normal tracking-tight text-ink sm:text-5xl">
                      {QUINCEANERA_DEMO_DATA.protagonista}
                    </h3>
                    <p className="mt-3 max-w-sm font-serif text-base italic text-ink-secondary">
                      “{QUINCEANERA_DEMO_DATA.citaEditorial}”
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsOpened(true)}
                    className="group inline-flex items-center gap-2.5 rounded-full bg-obsidian px-8 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-ink-light shadow-lg transition-all hover:bg-charcoal"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-gold-soft" />
                    Abrir Invitación
                  </button>
                </motion.div>
              ) : (
                /* INVITACIÓN COMPLETA ABIERTA */
                <motion.div
                  key="opened"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className={cn(
                    "divide-y divide-ink/8 bg-ivory",
                    viewportMode === "mobile" ? "max-h-[680px] overflow-y-auto" : "",
                  )}
                >
                  {/* 1. Héroe con fotografía y nombres */}
                  <div
                    className={cn(
                      "grid items-center gap-8 p-6 sm:p-10",
                      viewportMode === "desktop" ? "md:grid-cols-2" : "grid-cols-1",
                    )}
                  >
                    <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-cream">
                      <Image
                        src="/images/demo/xv-hero.jpg"
                        alt="Valentina Morales XV Años"
                        fill
                        sizes="(max-width: 768px) 360px, 440px"
                        className="object-cover object-top"
                      />
                    </div>

                    <div className="text-center md:text-left">
                      <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-gold-deep">
                        Mis Quince Años
                      </p>
                      <h3 className="mt-3 font-serif text-4xl font-normal tracking-tight text-ink sm:text-5xl">
                        Valentina{" "}
                        <span className="block italic text-gold-deep">Morales</span>
                      </h3>
                      <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                        Con la bendición de mis padres{" "}
                        <strong className="font-medium text-ink">
                          {QUINCEANERA_DEMO_DATA.padres.join(" & ")}
                        </strong>{" "}
                        y el cariño de mis padrinos{" "}
                        <strong className="font-medium text-ink">
                          {QUINCEANERA_DEMO_DATA.padrinos.join(" & ")}
                        </strong>
                        .
                      </p>

                      <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/35 bg-alabaster px-4 py-2 text-xs text-ink">
                        <Calendar className="h-3.5 w-3.5 text-gold-deep" />
                        {QUINCEANERA_DEMO_DATA.fechaTexto}
                      </div>
                    </div>
                  </div>

                  {/* 2. Cuenta regresiva en tiempo real */}
                  <div className="bg-cream/65 px-6 py-10 text-center">
                    <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-ink-muted">
                      Cuenta Regresiva
                    </p>
                    <div className="mx-auto mt-5 grid max-w-lg grid-cols-4 gap-2.5 sm:gap-4">
                      {[
                        { label: "Días", value: countdown.days },
                        { label: "Horas", value: countdown.hours },
                        { label: "Min", value: countdown.minutes },
                        { label: "Seg", value: countdown.seconds },
                      ].map((unit) => (
                        <div
                          key={unit.label}
                          className="rounded-2xl border border-ink/10 bg-alabaster py-4"
                        >
                          <p className="font-serif text-3xl font-medium text-ink sm:text-4xl">
                            {String(unit.value).padStart(2, "0")}
                          </p>
                          <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                            {unit.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 3. Itinerario y Ubicación */}
                  <div
                    className={cn(
                      "grid gap-8 p-6 sm:p-10",
                      viewportMode === "desktop" ? "md:grid-cols-2" : "grid-cols-1",
                    )}
                  >
                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-gold-deep">
                        Itinerario de la Noche
                      </p>
                      <div className="mt-5 space-y-4">
                        {QUINCEANERA_DEMO_DATA.itinerario.map((step) => (
                          <div
                            key={step.titulo}
                            className="rounded-2xl border border-ink/8 bg-alabaster p-4"
                          >
                            <div className="flex items-center gap-2 font-mono text-[11px] text-gold-deep">
                              <Clock className="h-3.5 w-3.5" />
                              {step.hora}
                            </div>
                            <h4 className="mt-1.5 font-serif text-xl text-ink">
                              {step.titulo}
                            </h4>
                            <p className="text-xs text-ink-secondary">{step.lugar}</p>
                            <p className="mt-1 text-[11px] text-ink-muted">{step.nota}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Mapa y Dirección */}
                    <div className="flex flex-col justify-between rounded-[1.75rem] border border-ink/10 bg-alabaster p-6">
                      <div>
                        <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-gold-deep">
                          Ubicación &amp; Mapa
                        </p>
                        <h4 className="mt-2 font-serif text-2xl text-ink">
                          {QUINCEANERA_DEMO_DATA.ubicacion.recinto}
                        </h4>
                        <p className="mt-1 flex items-start gap-2 text-sm text-ink-secondary">
                          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                          {QUINCEANERA_DEMO_DATA.ubicacion.direccion},{" "}
                          {QUINCEANERA_DEMO_DATA.ubicacion.ciudad}
                        </p>
                        <p className="mt-2 text-xs text-ink-muted">
                          {QUINCEANERA_DEMO_DATA.ubicacion.referencia}
                        </p>

                        {/* Mapa editorial estilizado */}
                        <div className="relative mt-5 h-40 overflow-hidden rounded-2xl border border-ink/10 bg-cream">
                          <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(to_right,rgba(26,24,22,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(26,24,22,0.08)_1px,transparent_1px)] [background-size:24px_24px]" />
                          <div className="relative flex h-full flex-col items-center justify-center p-4 text-center">
                            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-obsidian text-gold-soft shadow-md">
                              <MapPin className="h-4 w-4" />
                            </span>
                            <span className="mt-2 rounded-full bg-ivory/90 px-3 py-1 font-mono text-[10px] text-ink">
                              Villa Serena · Acceso Sur
                            </span>
                          </div>
                        </div>
                      </div>

                      <a
                        href={QUINCEANERA_DEMO_DATA.ubicacion.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-obsidian px-5 py-3 text-xs font-medium uppercase tracking-[0.18em] text-ink-light transition-colors hover:bg-charcoal"
                      >
                        <Navigation className="h-3.5 w-3.5 text-gold-soft" />
                        Abrir en Google Maps
                      </a>
                    </div>
                  </div>

                  {/* 4. Galería y Código de Vestimenta */}
                  <div
                    className={cn(
                      "grid gap-8 bg-cream/40 p-6 sm:p-10",
                      viewportMode === "desktop" ? "md:grid-cols-12" : "grid-cols-1",
                    )}
                  >
                    <div
                      className={cn(
                        viewportMode === "desktop" ? "md:col-span-7" : "",
                      )}
                    >
                      <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-gold-deep">
                        Galería Editorial
                      </p>
                      <div className="mt-4 grid grid-cols-3 gap-3">
                        {QUINCEANERA_DEMO_DATA.galeria.map((foto) => (
                          <div
                            key={foto.titulo}
                            className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-cream"
                          >
                            <Image
                              src={foto.src}
                              alt={foto.titulo}
                              fill
                              sizes="200px"
                              className="object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div
                      className={cn(
                        "rounded-[1.75rem] border border-ink/10 bg-alabaster p-6",
                        viewportMode === "desktop" ? "md:col-span-5" : "",
                      )}
                    >
                      <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-gold-deep">
                        Vestimenta
                      </p>
                      <h4 className="mt-2 font-serif text-2xl text-ink">
                        {QUINCEANERA_DEMO_DATA.vestimenta.etiqueta}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                        {QUINCEANERA_DEMO_DATA.vestimenta.nota}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-3">
                        {QUINCEANERA_DEMO_DATA.vestimenta.colores.map((c) => (
                          <div key={c.nombre} className="flex flex-col items-center gap-1">
                            <span
                              className="h-7 w-7 rounded-full border border-ink/15"
                              style={{ backgroundColor: c.hex }}
                            />
                            <span className="text-[10px] text-ink-muted">{c.nombre}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* 5. Confirmación de Asistencia (RSVP) */}
                  <div className="p-6 sm:p-10">
                    <div className="mx-auto max-w-xl text-center">
                      <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-gold-deep">
                        Confirmación de Asistencia
                      </p>
                      <h4 className="mt-2 font-serif text-3xl text-ink">
                        ¿Nos acompañas en esta noche?
                      </h4>

                      {rsvpSubmitted ? (
                        <div className="mt-6 rounded-[1.75rem] border border-gold/40 bg-alabaster p-7">
                          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-obsidian text-gold-soft">
                            <Check className="h-5 w-5" />
                          </div>
                          <p className="mt-4 font-serif text-2xl text-ink">
                            Gracias, {guestName}
                          </p>
                          <p className="mt-1 text-sm text-ink-secondary">
                            {attending === "si"
                              ? `Registramos tu confirmación en esta demostración para ${passes} ${
                                  passes === "1" ? "persona" : "personas"
                                }.`
                              : "Registramos tu mensaje con cariño."}
                          </p>
                          <button
                            type="button"
                            onClick={() => setRsvpSubmitted(false)}
                            className="mt-5 text-xs uppercase tracking-[0.18em] text-gold-deep underline underline-offset-4"
                          >
                            Editar respuesta
                          </button>
                        </div>
                      ) : (
                        <form
                          onSubmit={handleRsvpSubmit}
                          className="mt-6 space-y-4 text-left"
                        >
                          <div>
                            <label
                              htmlFor="demo-rsvp-name"
                              className="block text-[11px] uppercase tracking-[0.18em] text-ink-muted"
                            >
                              Nombre y apellido
                            </label>
                            <input
                              id="demo-rsvp-name"
                              type="text"
                              required
                              value={guestName}
                              onChange={(e) => setGuestName(e.target.value)}
                              placeholder="Ej. Elena Vargas y familia"
                              className="mt-1.5 w-full rounded-xl border border-ink/15 bg-alabaster px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-gold focus:outline-none"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <button
                              type="button"
                              onClick={() => setAttending("si")}
                              className={cn(
                                "rounded-xl border py-3 text-xs font-medium uppercase tracking-[0.14em] transition-colors",
                                attending === "si"
                                  ? "border-obsidian bg-obsidian text-ink-light"
                                  : "border-ink/15 bg-alabaster text-ink-secondary",
                              )}
                            >
                              Asistiré con gusto
                            </button>
                            <button
                              type="button"
                              onClick={() => setAttending("no")}
                              className={cn(
                                "rounded-xl border py-3 text-xs font-medium uppercase tracking-[0.14em] transition-colors",
                                attending === "no"
                                  ? "border-obsidian bg-obsidian text-ink-light"
                                  : "border-ink/15 bg-alabaster text-ink-secondary",
                              )}
                            >
                              No podré asistir
                            </button>
                          </div>

                          {attending === "si" && (
                            <div className="grid gap-3 sm:grid-cols-2">
                              <div>
                                <label
                                  htmlFor="demo-rsvp-passes"
                                  className="block text-[11px] uppercase tracking-[0.18em] text-ink-muted"
                                >
                                  Pases confirmados
                                </label>
                                <select
                                  id="demo-rsvp-passes"
                                  value={passes}
                                  onChange={(e) => setPasses(e.target.value)}
                                  className="mt-1.5 w-full rounded-xl border border-ink/15 bg-alabaster px-4 py-3 text-sm text-ink focus:border-gold focus:outline-none"
                                >
                                  <option value="1">1 persona</option>
                                  <option value="2">2 personas</option>
                                  <option value="3">3 personas</option>
                                  <option value="4">4 personas</option>
                                </select>
                              </div>
                              <div>
                                <label
                                  htmlFor="demo-rsvp-song"
                                  className="block text-[11px] uppercase tracking-[0.18em] text-ink-muted"
                                >
                                  Canción o nota
                                </label>
                                <input
                                  id="demo-rsvp-song"
                                  type="text"
                                  value={songNote}
                                  onChange={(e) => setSongNote(e.target.value)}
                                  placeholder="Opcional"
                                  className="mt-1.5 w-full rounded-xl border border-ink/15 bg-alabaster px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-gold focus:outline-none"
                                />
                              </div>
                            </div>
                          )}

                          <button
                            type="submit"
                            className="w-full rounded-full bg-obsidian py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-ink-light transition-colors hover:bg-charcoal"
                          >
                            Confirmar Asistencia
                          </button>
                        </form>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
