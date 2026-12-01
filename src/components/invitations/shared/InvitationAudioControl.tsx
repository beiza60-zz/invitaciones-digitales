"use client";

import { useState } from "react";
import { Music2, Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";

export type AudioVariant =
  | "floral"
  | "princess"
  | "glamour"
  | "romantic"
  | "royal"
  | "editorial"
  | "cobalt"
  | "starlight";

interface InvitationAudioControlProps {
  tituloPista?: string;
  interprete?: string;
  variant: AudioVariant;
}

export function InvitationAudioControl({
  tituloPista = "Ambiente Instrumental",
  interprete = "Selección Curada",
  variant,
}: InvitationAudioControlProps) {
  const [playing, setPlaying] = useState(false);

  const variantClasses: Record<AudioVariant, string> = {
    floral: "rounded-full border-[#C97A88]/45 bg-white text-[#4E1E2B]",
    princess:
      "rounded-full border-white bg-white/80 text-[#4A4668] backdrop-blur-md",
    glamour: "rounded-full border-[#D4B06E]/45 bg-[#1B1417] text-[#F7F2EC]",
    romantic: "rounded-full border-[#B99A78]/45 bg-white text-[#2D2724]",
    royal: "rounded-full border-[#CFA458]/45 bg-[#15221F] text-[#F5EFE6]",
    editorial: "rounded-none border-[#141414] bg-white text-[#141414]",
    cobalt: "rounded-none border-[#17223B] bg-white text-[#17223B]",
    starlight:
      "rounded-full border-[#C8BEE8]/45 bg-[#232242]/85 text-[#F8F7FC] backdrop-blur-md",
  };

  return (
    <button
      type="button"
      onClick={() => setPlaying((prev) => !prev)}
      aria-label={playing ? `Pausar ${tituloPista}` : `Reproducir ${tituloPista}`}
      className={cn(
        "inline-flex min-h-[36px] max-w-full items-center gap-1.5 border px-3 py-1.5 text-[11px] font-medium transition-all",
        variantClasses[variant],
      )}
      title={`${tituloPista} — ${interprete}`}
    >
      {playing ? (
        <Volume2 className="h-3.5 w-3.5 shrink-0" />
      ) : (
        <VolumeX className="h-3.5 w-3.5 shrink-0 opacity-75" />
      )}
      <span className="max-w-[115px] truncate sm:max-w-[165px]">
        {playing ? tituloPista : "Música"}
      </span>
      {playing ? (
        <span aria-hidden="true" className="inline-flex items-end gap-0.5">
          <span className="h-2.5 w-0.5 animate-pulse bg-current" />
          <span className="h-3.5 w-0.5 animate-pulse bg-current [animation-delay:150ms]" />
          <span className="h-2 w-0.5 animate-pulse bg-current [animation-delay:300ms]" />
        </span>
      ) : (
        <Music2 className="h-3 w-3 shrink-0 opacity-55" />
      )}
    </button>
  );
}
