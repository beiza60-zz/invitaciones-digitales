"use client";

import Image from "next/image";
import { Music2, Pause, Play, Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface SpotifyStylePlayerProps {
  tituloPista: string;
  interprete: string;
  portadaUrl?: string;
  hasAudioSource: boolean;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  notice?: string | null;
  onTogglePlay: () => void;
  onSeek: (value: number) => void;
}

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
  onTogglePlay,
  onSeek,
}: SpotifyStylePlayerProps) {
  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="mx-auto w-full max-w-md rounded-[1.75rem] border border-white/85 bg-white/62 p-4 text-[#4A2559] shadow-[0_18px_40px_-18px_rgba(92,50,112,0.28)] backdrop-blur-md sm:px-5 sm:py-4">
      <div className="flex items-center gap-3 sm:gap-3.5">
        {/* Ecualizador animado */}
        <span aria-hidden="true" className="hidden items-end gap-0.5 sm:inline-flex">
          <span className={cn("h-3 w-0.5 rounded-full bg-[#7E4D92]", isPlaying && "animate-pulse")} />
          <span className={cn("h-5 w-0.5 rounded-full bg-[#68377B]", isPlaying && "animate-pulse [animation-delay:120ms]")} />
          <span className={cn("h-3.5 w-0.5 rounded-full bg-[#9D70B0]", isPlaying && "animate-pulse [animation-delay:240ms]")} />
          <span className={cn("h-2.5 w-0.5 rounded-full bg-[#7E4D92]", isPlaying && "animate-pulse [animation-delay:320ms]")} />
        </span>

        {/* Portada de canción */}
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-[#C59B5F]/45 bg-[#EFE4F5] shadow-xs">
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
              <Music2 className="h-6 w-6 text-[#68377B]" />
            </div>
          )}
        </div>

        {/* Título y artista */}
        <div className="min-w-0 flex-1 text-left">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-medium tracking-[0.08em] text-[#7D5E8B]">
            <Volume2 className="h-3 w-3" />
            {isPlaying ? "Sonando ahora" : "Melodía de Mis XV"}
          </span>
          <p className="truncate font-serif text-lg font-medium text-[#3B144E] sm:text-xl">
            {tituloPista}
          </p>
          <p className="truncate text-xs text-[#6B5378]">{interprete}</p>
        </div>

        {/* Botón Play / Pause */}
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? "Pausar música" : "Reproducir música"}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#68377B] text-white shadow-[0_10px_24px_-8px_rgba(104,55,123,0.75)] transition-transform hover:scale-105 hover:bg-[#532965] active:scale-95"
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
            className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#D9C6E4] accent-[#68377B] disabled:cursor-default"
            style={{
              background: `linear-gradient(to right, #68377B ${progressPct}%, rgba(104,55,123,0.18) ${progressPct}%)`,
            }}
          />
        </div>
        <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] text-[#7A6188]">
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
        <p className="mt-2.5 rounded-xl border border-[#C59B5F]/35 bg-white/80 px-3 py-2 text-[11px] leading-snug text-[#4A2559]">
          {notice}
        </p>
      )}
    </div>
  );
}
