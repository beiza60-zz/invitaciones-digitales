"use client";

import Image from "next/image";
import { Music2, Pause, Play, Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";

type PlayerTheme = "butterfly" | "tiana";

interface SpotifyStylePlayerProps {
  tituloPista: string;
  interprete: string;
  portadaUrl?: string;
  hasAudioSource: boolean;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  notice?: string | null;
  theme?: PlayerTheme;
  onTogglePlay: () => void;
  onSeek: (value: number) => void;
}

const PLAYER_THEMES: Record<
  PlayerTheme,
  {
    card: string;
    eq: [string, string, string];
    thumb: string;
    icon: string;
    label: string;
    title: string;
    artist: string;
    button: string;
    slider: string;
    fillHex: string;
    trackHex: string;
    time: string;
    notice: string;
  }
> = {
  butterfly: {
    card: "border-white/85 bg-white/62 text-[#4A2559] shadow-[0_18px_40px_-18px_rgba(92,50,112,0.28)]",
    eq: ["bg-[#7E4D92]", "bg-[#68377B]", "bg-[#9D70B0]"],
    thumb: "border-[#C59B5F]/45 bg-[#EFE4F5]",
    icon: "text-[#68377B]",
    label: "text-[#7D5E8B]",
    title: "text-[#3B144E]",
    artist: "text-[#6B5378]",
    button:
      "bg-[#68377B] text-white shadow-[0_10px_24px_-8px_rgba(104,55,123,0.75)] hover:bg-[#532965]",
    slider: "bg-[#D9C6E4] accent-[#68377B]",
    fillHex: "#68377B",
    trackHex: "rgba(104,55,123,0.18)",
    time: "text-[#7A6188]",
    notice: "border-[#C59B5F]/35 bg-white/80 text-[#4A2559]",
  },
  tiana: {
    card: "border-[#E5C168]/50 bg-gradient-to-br from-[#0F2D21]/90 via-[#091E16]/94 to-[#06140E]/96 text-[#F5F0E5] shadow-[0_24px_56px_-18px_rgba(0,0,0,0.9)]",
    eq: ["bg-[#FFF4C2]", "bg-[#E8C56E]", "bg-[#D9B5A9]"],
    thumb: "border-[#E5C168]/65 bg-[#071811]",
    icon: "text-[#F2D382]",
    label: "text-[#F2D382]",
    title: "text-[#FAF3E6]",
    artist: "text-[#D9B5A9]",
    button:
      "border border-[#FFF4C2]/80 bg-[linear-gradient(135deg,#9E6F1D_0%,#E8C771_28%,#FFF6CF_50%,#CFA042_76%,#8F6214_100%)] text-[#0E1E16] shadow-[inset_0_1px_1px_rgba(255,253,235,0.9),0_10px_24px_-6px_rgba(232,199,113,0.45)] hover:brightness-108",
    slider: "bg-[#123527] accent-[#F2D382]",
    fillHex: "#F2D382",
    trackHex: "rgba(229,193,104,0.25)",
    time: "text-[#E4DFCE]",
    notice: "border-[#E5C168]/45 bg-[#081A13]/92 text-[#F5F0E5]",
  },
};

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

/**
 * Reproductor musical elegante estilo frosted perlado.
 * Conectado al elemento <audio> compartido de la invitación para reproducirse
 * automáticamente al abrir el sobre y mantener sincronía real.
 */
export function SpotifyStylePlayer({
  tituloPista,
  interprete,
  portadaUrl,
  hasAudioSource,
  isPlaying,
  currentTime,
  duration,
  notice,
  theme = "butterfly",
  onTogglePlay,
  onSeek,
}: SpotifyStylePlayerProps) {
  const progressPct =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const t = PLAYER_THEMES[theme];

  return (
    <div
      className={cn(
        "mx-auto w-full max-w-md rounded-[1.75rem] border p-4 backdrop-blur-md sm:px-5 sm:py-4",
        t.card,
      )}
    >
      <div className="flex items-center gap-3 sm:gap-3.5">
        {/* Ecualizador animado */}
        <span
          aria-hidden="true"
          className="hidden items-end gap-0.5 sm:inline-flex"
        >
          <span
            className={cn(
              "h-3 w-0.5 rounded-full",
              t.eq[0],
              isPlaying && "animate-pulse",
            )}
          />
          <span
            className={cn(
              "h-5 w-0.5 rounded-full",
              t.eq[1],
              isPlaying && "animate-pulse [animation-delay:120ms]",
            )}
          />
          <span
            className={cn(
              "h-3.5 w-0.5 rounded-full",
              t.eq[2],
              isPlaying && "animate-pulse [animation-delay:240ms]",
            )}
          />
          <span
            className={cn(
              "h-2.5 w-0.5 rounded-full",
              t.eq[0],
              isPlaying && "animate-pulse [animation-delay:320ms]",
            )}
          />
        </span>

        {/* Portada de canción */}
        <div
          className={cn(
            "relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border shadow-xs",
            t.thumb,
          )}
        >
          {portadaUrl ? (
            <Image
              src={portadaUrl}
              alt={tituloPista}
              fill
              sizes="56px"
              className={cn(
                "object-cover transition-transform duration-700",
                isPlaying && "scale-105",
              )}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <Music2 className={cn("h-6 w-6", t.icon)} />
            </div>
          )}
        </div>

        {/* Título y artista */}
        <div className="min-w-0 flex-1 text-left">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 text-[10px] font-medium tracking-[0.08em]",
              t.label,
            )}
          >
            <Volume2 className="h-3 w-3" />
            {isPlaying ? "Sonando ahora" : "Melodía de Mis XV"}
          </span>
          <p
            className={cn(
              "truncate font-serif text-lg font-medium sm:text-xl",
              t.title,
            )}
          >
            {tituloPista}
          </p>
          <p className={cn("truncate text-xs", t.artist)}>{interprete}</p>
        </div>

        {/* Botón Play / Pause */}
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? "Pausar música" : "Reproducir música"}
          className={cn(
            "flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-transform hover:scale-105 active:scale-95",
            t.button,
          )}
        >
          {isPlaying ? (
            <Pause className="h-5 w-5 fill-current" />
          ) : (
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          )}
        </button>
      </div>

      {/* Barra de progreso y tiempo */}
      <div className="mt-3.5">
        <div className="relative flex items-center">
          <input
            type="range"
            aria-label="Progreso de reproducción"
            min={0}
            max={duration || 100}
            value={hasAudioSource ? currentTime : 0}
            disabled={!hasAudioSource}
            onChange={(e) => onSeek(Number(e.target.value))}
            className={cn(
              "h-1.5 w-full cursor-pointer appearance-none rounded-full disabled:cursor-default",
              t.slider,
            )}
            style={{
              background: `linear-gradient(to right, ${t.fillHex} ${progressPct}%, ${t.trackHex} ${progressPct}%)`,
            }}
          />
        </div>
        <div
          className={cn(
            "mt-1.5 flex items-center justify-between font-mono text-[10px]",
            t.time,
          )}
        >
          <span>{hasAudioSource ? formatSeconds(currentTime) : "0:00"}</span>
          <span>
            {duration > 0
              ? formatSeconds(duration)
              : hasAudioSource
                ? "Cargando..."
                : "Audio configurable"}
          </span>
        </div>
      </div>

      {notice && (
        <p
          className={cn(
            "mt-2.5 rounded-xl border px-3 py-2 text-[11px] leading-snug",
            t.notice,
          )}
        >
          {notice}
        </p>
      )}
    </div>
  );
}
