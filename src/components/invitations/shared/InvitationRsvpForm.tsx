"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { Check } from "lucide-react";
import type { InvitationContentData } from "@/types/domain";
import { cn } from "@/lib/utils";

export type RsvpVariant =
  | "floral"
  | "princess"
  | "glamour"
  | "romantic"
  | "royal"
  | "editorial"
  | "cobalt"
  | "starlight";

interface InvitationRsvpFormProps {
  rsvpConfig: InvitationContentData["rsvpConfig"];
  protagonista: string;
  variant: RsvpVariant;
}

export function InvitationRsvpForm({
  rsvpConfig,
  protagonista,
  variant,
}: InvitationRsvpFormProps) {
  const params = useParams<{ slug?: string }>();
  const [name, setName] = useState("");
  const [attending, setAttending] = useState<"si" | "no">("si");
  const [passes, setPasses] = useState("1");
  const [songOrNote, setSongOrNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const isSquare = variant === "editorial" || variant === "cobalt";

  const styles: Record<
    RsvpVariant,
    {
      wrapper: string;
      label: string;
      input: string;
      btnActive: string;
      btnIdle: string;
      submit: string;
      passCard: string;
      badge: string;
    }
  > = {
    floral: {
      wrapper:
        "rounded-3xl border border-[#C97A88]/35 bg-white p-5 sm:p-8 text-[#4E1E2B] shadow-xs",
      label: "text-[11px] uppercase tracking-[0.18em] text-[#6B7F6E]",
      input:
        "rounded-xl border border-[#C97A88]/30 bg-[#FDF6F7] px-4 py-3 text-sm text-[#4E1E2B] focus:border-[#C97A88] focus:outline-none",
      btnActive: "border-[#C97A88] bg-[#C97A88]/18 text-[#4E1E2B] font-semibold",
      btnIdle: "border-[#C97A88]/25 bg-white text-[#4E1E2B]/70",
      submit: "rounded-full bg-[#4E1E2B] text-white hover:bg-[#6B7F6E]",
      passCard:
        "rounded-3xl border border-[#C97A88]/40 bg-white p-7 text-center text-[#4E1E2B]",
      badge: "bg-[#C97A88]/20 text-[#4E1E2B]",
    },
    princess: {
      wrapper:
        "rounded-3xl border border-white bg-white/80 p-5 sm:p-8 text-[#4A4668] backdrop-blur-xl shadow-[0_20px_50px_-24px_rgba(141,122,184,0.35)]",
      label: "text-[11px] uppercase tracking-[0.18em] text-[#8D7AB8]",
      input:
        "rounded-2xl border border-[#B8CCE8] bg-white/90 px-4 py-3 text-sm text-[#4A4668] focus:border-[#8D7AB8] focus:outline-none",
      btnActive: "border-[#8D7AB8] bg-[#8D7AB8]/18 text-[#4A4668] font-semibold",
      btnIdle: "border-[#B8CCE8]/60 bg-white/60 text-[#4A4668]/70",
      submit: "rounded-full bg-[#8D7AB8] text-white hover:bg-[#4A4668]",
      passCard:
        "rounded-3xl border border-white bg-white/85 p-7 text-center text-[#4A4668] backdrop-blur-xl",
      badge: "bg-[#B8CCE8]/45 text-[#4A4668]",
    },
    glamour: {
      wrapper:
        "rounded-2xl border border-[#D4B06E]/35 bg-[#1B1417] p-5 sm:p-8 text-[#F7F2EC]",
      label: "text-[11px] uppercase tracking-[0.2em] text-[#D4B06E]",
      input:
        "rounded-lg border border-[#D4B06E]/30 bg-[#110E10] px-4 py-3 text-sm text-[#F7F2EC] placeholder:text-[#F7F2EC]/35 focus:border-[#D4B06E] focus:outline-none",
      btnActive: "border-[#D4B06E] bg-[#641F32] text-[#F7F2EC] font-semibold",
      btnIdle: "border-[#D4B06E]/25 bg-[#110E10] text-[#F7F2EC]/70",
      submit:
        "rounded-lg bg-[#D4B06E] text-[#110E10] font-semibold hover:bg-[#E7DED2]",
      passCard:
        "rounded-2xl border border-[#D4B06E]/45 bg-[#1B1417] p-7 text-center text-[#F7F2EC]",
      badge: "bg-[#641F32] text-[#D4B06E] border border-[#D4B06E]/40",
    },
    romantic: {
      wrapper:
        "rounded-3xl border border-[#B99A78]/35 bg-white p-5 sm:p-8 text-[#2D2724]",
      label: "text-[11px] uppercase tracking-[0.18em] text-[#73826D]",
      input:
        "rounded-xl border border-[#E7DED2] bg-[#FAF7F2] px-4 py-3 text-sm text-[#2D2724] focus:border-[#B99A78] focus:outline-none",
      btnActive: "border-[#B99A78] bg-[#B99A78]/18 text-[#2D2724] font-semibold",
      btnIdle: "border-[#E7DED2] bg-white text-[#2D2724]/70",
      submit: "rounded-full bg-[#2D2724] text-[#FAF7F2] hover:bg-[#73826D]",
      passCard:
        "rounded-3xl border border-[#B99A78]/45 bg-white p-7 text-center text-[#2D2724]",
      badge: "bg-[#E7DED2] text-[#2D2724]",
    },
    royal: {
      wrapper:
        "rounded-xl border border-[#CFA458]/40 bg-[#15221F] p-5 sm:p-8 text-[#F5EFE6]",
      label: "text-[11px] uppercase tracking-[0.2em] text-[#CFA458]",
      input:
        "rounded-lg border border-[#CFA458]/30 bg-[#101A18] px-4 py-3 text-sm text-[#F5EFE6] placeholder:text-[#F5EFE6]/35 focus:border-[#CFA458] focus:outline-none",
      btnActive: "border-[#CFA458] bg-[#4B1D30] text-[#F5EFE6] font-semibold",
      btnIdle: "border-[#CFA458]/25 bg-[#101A18] text-[#F5EFE6]/70",
      submit:
        "rounded-lg bg-[#CFA458] text-[#101A18] font-semibold hover:bg-[#E7DED2]",
      passCard:
        "rounded-xl border border-[#CFA458]/45 bg-[#15221F] p-7 text-center text-[#F5EFE6]",
      badge: "bg-[#4B1D30] text-[#CFA458] border border-[#CFA458]/40",
    },
    editorial: {
      wrapper: "border border-[#141414] bg-white p-5 sm:p-8 text-[#141414]",
      label: "font-mono text-[10px] uppercase tracking-[0.22em] text-[#6F6A64]",
      input:
        "rounded-none border border-[#141414]/35 bg-white px-4 py-3 text-sm text-[#141414] focus:border-[#141414] focus:outline-none",
      btnActive: "rounded-none border-[#141414] bg-[#141414] text-white font-semibold",
      btnIdle: "rounded-none border-[#141414]/25 bg-white text-[#141414]/70",
      submit: "rounded-none bg-[#141414] text-white hover:bg-[#141414]/85",
      passCard: "border border-[#141414] bg-white p-7 text-center text-[#141414]",
      badge: "bg-[#141414] text-white",
    },
    cobalt: {
      wrapper: "border border-[#17223B] bg-white p-5 sm:p-8 text-[#17223B]",
      label: "font-mono text-[10px] uppercase tracking-[0.22em] text-[#C05A46]",
      input:
        "rounded-none border border-[#17223B]/30 bg-[#F9F8F5] px-4 py-3 text-sm text-[#17223B] focus:border-[#17223B] focus:outline-none",
      btnActive: "rounded-none border-[#17223B] bg-[#17223B] text-white font-semibold",
      btnIdle: "rounded-none border-[#17223B]/25 bg-white text-[#17223B]/70",
      submit: "rounded-none bg-[#C05A46] text-white hover:bg-[#17223B]",
      passCard: "border border-[#17223B] bg-white p-7 text-center text-[#17223B]",
      badge: "bg-[#17223B] text-white",
    },
    starlight: {
      wrapper:
        "rounded-3xl border border-[#C8BEE8]/35 bg-[#232242]/90 p-5 sm:p-8 text-[#F8F7FC]",
      label: "text-[11px] uppercase tracking-[0.2em] text-[#E8B7C8]",
      input:
        "rounded-2xl border border-[#C8BEE8]/30 bg-[#191830] px-4 py-3 text-sm text-[#F8F7FC] placeholder:text-[#F8F7FC]/40 focus:border-[#E8B7C8] focus:outline-none",
      btnActive: "border-[#E8B7C8] bg-[#E8B7C8] text-[#191830] font-semibold",
      btnIdle: "border-[#C8BEE8]/25 bg-[#191830] text-[#F8F7FC]/75",
      submit:
        "rounded-full bg-[#C8BEE8] text-[#191830] font-semibold hover:bg-[#E8B7C8]",
      passCard:
        "rounded-3xl border border-[#C8BEE8]/45 bg-[#232242]/90 p-7 text-center text-[#F8F7FC]",
      badge: "bg-[#E8B7C8] text-[#191830]",
    },
  };

  const s = styles[variant];
  const passOptions = Array.from(
    { length: rsvpConfig.maxPasesEjemplo },
    (_, i) => String(i + 1),
  );

  if (submitted) {
    return (
      <div className={s.passCard}>
        <div
          className={cn(
            "mx-auto flex h-12 w-12 items-center justify-center rounded-full",
            s.badge,
          )}
        >
          <Check className="h-5 w-5" />
        </div>
        <h4 className="mt-4 font-serif text-2xl font-normal sm:text-3xl">
          Confirmación registrada (Demo)
        </h4>
        <p className="mt-2 text-sm opacity-85">
          {attending === "si"
            ? `${name}, registramos tu confirmación de prueba para ${passes} ${
                passes === "1" ? "persona" : "personas"
              } en el evento de ${protagonista}.`
            : `${name}, agradecemos mucho tu mensaje para ${protagonista}.`}
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-5 min-h-[44px] px-4 text-xs uppercase tracking-[0.2em] underline underline-offset-4 opacity-80 hover:opacity-100"
        >
          Modificar respuesta de prueba
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!name.trim()) return;
        setSubmitted(true);
        const routeSlug = typeof params?.slug === "string" ? params.slug : "";
        if (routeSlug) {
          void fetch(`/api/invitaciones/${encodeURIComponent(routeSlug)}/registros`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              tipo: "rsvp",
              nombre: name.trim(),
              asiste: attending,
              pases: Number(passes) || 1,
              notas: songOrNote.trim(),
            }),
          }).catch(() => {});
        }
      }}
      className={s.wrapper}
    >
      <div className="space-y-4">
        <p className={s.label}>{rsvpConfig.fechaLimiteTexto}</p>

        <div>
          <label htmlFor={`rsvp-name-${variant}`} className={cn("block", s.label)}>
            Nombre completo del invitado
          </label>
          <input
            id={`rsvp-name-${variant}`}
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ej. Familia Gutiérrez"
            className={cn("mt-1.5 min-h-[44px] w-full", s.input)}
          />
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => setAttending("si")}
            className={cn(
              "min-h-[44px] border px-2 py-2.5 text-xs uppercase tracking-[0.12em] transition-all",
              !isSquare && "rounded-xl",
              attending === "si" ? s.btnActive : s.btnIdle,
            )}
          >
            Asistiré
          </button>
          <button
            type="button"
            onClick={() => setAttending("no")}
            className={cn(
              "min-h-[44px] border px-2 py-2.5 text-xs uppercase tracking-[0.12em] transition-all",
              !isSquare && "rounded-xl",
              attending === "no" ? s.btnActive : s.btnIdle,
            )}
          >
            No podré ir
          </button>
        </div>

        {attending === "si" && (
          <div
            className={cn(
              "grid gap-3",
              rsvpConfig.permitirNotaCancion ? "@[480px]:grid-cols-2" : "grid-cols-1",
            )}
          >
            <div>
              <label
                htmlFor={`rsvp-passes-${variant}`}
                className={cn("block", s.label)}
              >
                Cantidad de pases
              </label>
              <select
                id={`rsvp-passes-${variant}`}
                value={passes}
                onChange={(e) => setPasses(e.target.value)}
                className={cn("mt-1.5 min-h-[44px] w-full", s.input)}
              >
                {passOptions.map((n) => (
                  <option key={n} value={n}>
                    {n} {n === "1" ? "invitado" : "invitados"}
                  </option>
                ))}
              </select>
            </div>

            {rsvpConfig.permitirNotaCancion && (
              <div>
                <label
                  htmlFor={`rsvp-note-${variant}`}
                  className={cn("block", s.label)}
                >
                  Canción o dedicatoria
                </label>
                <input
                  id={`rsvp-note-${variant}`}
                  type="text"
                  value={songOrNote}
                  onChange={(e) => setSongOrNote(e.target.value)}
                  placeholder="Opcional"
                  className={cn("mt-1.5 min-h-[44px] w-full", s.input)}
                />
              </div>
            )}
          </div>
        )}

        <button
          type="submit"
          className={cn(
            "mt-2 min-h-[48px] w-full py-3.5 text-xs uppercase tracking-[0.2em] transition-colors",
            s.submit,
          )}
        >
          Enviar Confirmación
        </button>
      </div>
    </form>
  );
}
