"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import {
  BayouFireflyField,
  TianaDivider,
  TianaGoldLanterns,
  TianaLilypads,
  TianaLotusCluster,
  TianaMagnoliaBlossom,
  TianaRoyalTiara,
} from "./TianaArt";

interface TianaEnvelopeCoverProps {
  etiquetaSuperior: string;
  tituloPrincipal: string;
  monograma: string;
  fechaLegible: string;
  heroSrc: string;
  isOpening: boolean;
  prefersReducedMotion: boolean;
  onOpen: () => void;
}

/** Partículas luminosas champagne y marfil en 3 planos de profundidad al abrir el sobre. */
const DEPTH_SPARKLES = [
  { x: -135, y: -230, size: 18, blur: 3, delay: 0.22 },
  { x: 138, y: -245, size: 16, blur: 2, delay: 0.26 },
  { x: -56, y: -290, size: 14, blur: 0, delay: 0.3 },
  { x: 52, y: -300, size: 15, blur: 0, delay: 0.33 },
  { x: 0, y: -215, size: 20, blur: 2, delay: 0.2 },
  { x: -170, y: -145, size: 11, blur: 1, delay: 0.36 },
  { x: 172, y: -150, size: 12, blur: 0, delay: 0.39 },
  { x: -96, y: -170, size: 9, blur: 0, delay: 0.42 },
  { x: 98, y: -175, size: 10, blur: 1, delay: 0.44 },
  { x: -24, y: -135, size: 12, blur: 0, delay: 0.47 },
  { x: 34, y: -125, size: 9, blur: 2, delay: 0.5 },
  { x: -130, y: -75, size: 8, blur: 0, delay: 0.54 },
  { x: 126, y: -80, size: 8, blur: 0, delay: 0.56 },
];

/**
 * Portada 4D de alta joyería en paleta oficial:
 * Verde bosque (#183D30), Esmeralda (#245B43), Champagne (#C5A46D), Marfil (#F5F0E5) y Rosa Loto (#D9B5A9).
 */
export function TianaEnvelopeCover({
  etiquetaSuperior,
  tituloPrincipal,
  monograma,
  fechaLegible,
  heroSrc,
  isOpening,
  prefersReducedMotion,
  onOpen,
}: TianaEnvelopeCoverProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sheenX: 50, sheenY: 50 });

  const initialLetter =
    monograma.trim().charAt(0) || tituloPrincipal.trim().charAt(0) || "S";

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || isOpening) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 7.5,
      ry: (px - 0.5) * 9.5,
      sheenX: Math.round(px * 100),
      sheenY: Math.round(py * 100),
    });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0, sheenX: 50, sheenY: 50 });
  };

  return (
    <motion.div
      key="tiana-envelope-cover"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 1.04, filter: "blur(5px)" }
      }
      transition={{ duration: 0.45 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      className="relative flex min-h-[700px] flex-col items-center justify-between overflow-hidden bg-[#183D30] px-4 pt-7 pb-10 text-center @[560px]:px-8"
    >
      {/* Escena real nocturna del castillo iluminado en tonos esmeralda (#183D30 -> #245B43) */}
      <Image
        src="/images/tiana/bayou-castle-emerald.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none object-cover object-center opacity-88"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#183D30]/45 via-[#245B43]/15 to-[#183D30]/82"
      />

      {/* Magnolia natural arriba izquierda & faroles dorados encendidos arriba derecha */}
      <div className="pointer-events-none absolute -top-2 -left-6 z-0 opacity-92 @[560px]:left-0">
        <TianaMagnoliaBlossom className="w-32 @[560px]:w-40" />
      </div>
      <div className="pointer-events-none absolute -top-1 -right-4 z-0 opacity-95 @[560px]:right-1">
        <TianaGoldLanterns className="w-24 @[560px]:w-32" />
      </div>

      <BayouFireflyField animated={!prefersReducedMotion} />

      {/* Doble marco interior fino en Champagne (#C5A46D) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-[2rem] border border-[#C5A46D]/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-[1.75rem] border border-[#F5F0E5]/14"
      />

      {/* Cabecera caligráfica con tiara metálica real */}
      <motion.div
        animate={
          isOpening && !prefersReducedMotion
            ? { y: -12, opacity: 0.45 }
            : { y: 0, opacity: 1 }
        }
        transition={{ duration: 0.6 }}
        className="relative z-10 mt-1 space-y-1.5"
      >
        <TianaRoyalTiara className="w-22 @[560px]:w-28" />
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.3em] text-[#C5A46D]">
          {etiquetaSuperior || "Mis XV años"}
        </p>
        <p className="font-script text-[clamp(3rem,11vw,4.5rem)] leading-[0.96] text-[#F5F0E5] drop-shadow-[0_6px_24px_rgba(10,28,21,0.85)]">
          {tituloPrincipal}
        </p>
        <TianaDivider variant="lotus" className="w-40 pt-1 @[560px]:w-48" />
      </motion.div>

      {/* Carta / Sobre de terciopelo esmeralda 4D interactivo */}
      <div
        className="relative z-20 my-6 w-full max-w-[356px] @[560px]:max-w-[404px]"
        style={{ perspective: "1450px" }}
      >
        {/* Estallido 4D de destellos champagne al abrir */}
        {isOpening && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center"
          >
            {DEPTH_SPARKLES.map((f, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 0, y: 12, scale: 0.2 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: [0, 1, 0], scale: 1 }
                    : {
                        opacity: [0, 1, 1, 0.9, 0],
                        x: [0, f.x * 0.42, f.x * 0.85, f.x * 1.12],
                        y: [18, f.y * 0.45, f.y * 0.9, f.y * 1.18],
                        scale: [0.3, 1.35, 1, 0.55],
                      }
                }
                transition={{
                  duration: 1.55,
                  delay: f.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  width: f.size,
                  height: f.size,
                  filter: f.blur ? `blur(${f.blur}px)` : undefined,
                }}
                className="absolute rounded-full bg-radial from-[#F5F0E5] via-[#C5A46D] to-[#9B783F] shadow-[0_0_24px_6px_rgba(197,164,109,0.9)]"
              />
            ))}
          </div>
        )}

        <motion.button
          type="button"
          onClick={onOpen}
          disabled={isOpening}
          aria-label="Abrir invitación"
          animate={
            prefersReducedMotion || isOpening
              ? { rotateX: 0, rotateY: 0 }
              : { rotateX: tilt.rx, rotateY: tilt.ry }
          }
          transition={{ type: "spring", stiffness: 180, damping: 22 }}
          className="group relative block w-full cursor-pointer text-left focus:outline-none disabled:cursor-wait"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Halo luminoso champagne detrás del sobre de lujo */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-3 -z-10 rounded-3xl bg-radial from-[#C5A46D]/30 via-[#245B43]/30 to-transparent blur-xl transition-opacity duration-500 group-hover:opacity-100"
          />

          <div
            aria-hidden="true"
            className="relative aspect-[1.42/1] w-full rounded-2xl shadow-[0_38px_80px_-14px_rgba(5,18,13,0.92),0_14px_30px_-8px_rgba(197,164,109,0.22)] transition-transform duration-500 group-hover:-translate-y-1.5"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Forro interior en champagne satinado y esmeralda */}
            <div className="absolute inset-0 overflow-hidden rounded-2xl border border-[#C5A46D]/85 bg-gradient-to-b from-[#6B5634] via-[#245B43] to-[#183D30]" />

            {/* Tarjeta interior Marfil (#F5F0E5) con retrato en arco difuminado que emerge */}
            <motion.div
              animate={
                isOpening
                  ? { y: prefersReducedMotion ? -20 : -116, scale: 1.04 }
                  : { y: 0, scale: 0.96 }
              }
              transition={{
                duration: 0.98,
                delay: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute inset-x-4 top-3 bottom-3 z-10 flex items-center gap-3.5 overflow-hidden rounded-xl border border-[#C5A46D]/90 bg-gradient-to-br from-[#FAF6EE] via-[#F5F0E5] to-[#EADBC6] px-4 py-3 text-left shadow-[0_18px_38px_rgba(8,22,17,0.55)]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-1.5 rounded-lg border border-[#C5A46D]/50"
              />
              <div className="relative h-22 w-15 shrink-0 overflow-hidden rounded-t-full rounded-b-lg border border-[#C5A46D] shadow-xs [mask-image:radial-gradient(ellipse_96%_96%_at_50%_48%,black_78%,transparent_100%)]">
                <Image
                  src={heroSrc}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-cover object-top"
                />
              </div>
              <div className="relative z-10 min-w-0 flex-1">
                <p className="font-mono text-[8.5px] font-semibold uppercase tracking-[0.24em] text-[#7D6031]">
                  Estás invitado
                </p>
                <p className="mt-0.5 truncate font-script text-2xl text-[#183D30]">
                  {tituloPrincipal}
                </p>
                <p className="mt-0.5 font-mono text-[8.5px] uppercase tracking-[0.16em] text-[#245B43]">
                  {fechaLegible}
                </p>
              </div>
            </motion.div>

            {/* Cuerpo frontal en terciopelo Esmeralda (#245B43 -> #183D30) con bisel Champagne (#C5A46D) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-2xl"
            >
              <svg
                viewBox="0 0 400 280"
                preserveAspectRatio="none"
                className="h-full w-full"
              >
                <defs>
                  <filter
                    id="velvetPaperGrain"
                    x="0"
                    y="0"
                    width="100%"
                    height="100%"
                  >
                    <feTurbulence
                      type="fractalNoise"
                      baseFrequency="0.85"
                      numOctaves="3"
                      stitchTiles="stitch"
                      result="noise"
                    />
                    <feColorMatrix
                      type="saturate"
                      values="0"
                      in="noise"
                      result="mono"
                    />
                    <feComponentTransfer in="mono" result="faint">
                      <feFuncA type="linear" slope="0.055" />
                    </feComponentTransfer>
                  </filter>
                  <linearGradient
                    id="envLeftEmerald"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#2B6B50" />
                    <stop offset="55%" stopColor="#245B43" />
                    <stop offset="100%" stopColor="#183D30" />
                  </linearGradient>
                  <linearGradient
                    id="envRightEmerald"
                    x1="1"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#266148" />
                    <stop offset="55%" stopColor="#1E4D3B" />
                    <stop offset="100%" stopColor="#143328" />
                  </linearGradient>
                  <linearGradient
                    id="envBottomEmerald"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#2F7256" />
                    <stop offset="50%" stopColor="#245B43" />
                    <stop offset="100%" stopColor="#183D30" />
                  </linearGradient>
                  <linearGradient
                    id="champagneBorder"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#F5F0E5" />
                    <stop offset="50%" stopColor="#C5A46D" />
                    <stop offset="100%" stopColor="#8F6E38" />
                  </linearGradient>
                </defs>

                <polygon
                  points="0,0 200,146 0,280"
                  fill="url(#envLeftEmerald)"
                  stroke="url(#champagneBorder)"
                  strokeOpacity="0.65"
                  strokeWidth="1.25"
                />
                <polygon
                  points="400,0 200,146 400,280"
                  fill="url(#envRightEmerald)"
                  stroke="url(#champagneBorder)"
                  strokeOpacity="0.65"
                  strokeWidth="1.25"
                />
                <polygon
                  points="0,280 200,130 400,280"
                  fill="url(#envBottomEmerald)"
                  stroke="url(#champagneBorder)"
                  strokeOpacity="0.82"
                  strokeWidth="1.45"
                />
                <rect
                  width="400"
                  height="280"
                  filter="url(#velvetPaperGrain)"
                  opacity="0.85"
                />

                {/* Cintas de satén verde bosque y champagne colgando bajo el sello */}
                <path
                  d="M190,158 L184,254 L195,241 L200,254 L200,158 Z"
                  fill="#183D30"
                  stroke="#C5A46D"
                  strokeOpacity="0.85"
                  strokeWidth="0.95"
                />
                <path
                  d="M200,158 L200,254 L205,241 L216,254 L210,158 Z"
                  fill="#245B43"
                  stroke="#C5A46D"
                  strokeOpacity="0.85"
                  strokeWidth="0.95"
                />
              </svg>

              {/* Brillo especular 4D dinámico según el puntero */}
              <div
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(circle at ${tilt.sheenX}% ${tilt.sheenY}%, rgba(245,240,229,0.2) 0%, transparent 56%)`,
                }}
              />
            </div>

            {/* Solapa triangular 3D en terciopelo esmeralda luminoso */}
            <motion.div
              animate={
                isOpening
                  ? { rotateX: prefersReducedMotion ? -20 : -174, zIndex: 5 }
                  : { rotateX: 0, zIndex: 30 }
              }
              transition={{
                duration: 0.82,
                delay: 0.14,
                ease: [0.4, 0, 0.2, 1],
              }}
              style={{
                transformOrigin: "top center",
                transformStyle: "preserve-3d",
              }}
              className="pointer-events-none absolute inset-x-0 top-0 h-[62%]"
            >
              <svg
                viewBox="0 0 400 174"
                preserveAspectRatio="none"
                className="h-full w-full drop-shadow-[0_14px_24px_rgba(6,20,15,0.68)]"
              >
                <defs>
                  <linearGradient
                    id="flap4DEmerald"
                    x1="0"
                    y1="0"
                    x2="0.4"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#31765A" />
                    <stop offset="55%" stopColor="#245B43" />
                    <stop offset="100%" stopColor="#183D30" />
                  </linearGradient>
                </defs>
                <polygon
                  points="0,0 400,0 200,168"
                  fill="url(#flap4DEmerald)"
                  stroke="#C5A46D"
                  strokeOpacity="0.92"
                  strokeWidth="1.65"
                />
                <polygon
                  points="14,7 386,7 200,159"
                  fill="none"
                  stroke="#F5F0E5"
                  strokeOpacity="0.4"
                  strokeWidth="0.75"
                />
              </svg>
            </motion.div>

            {/* Sello de lacre champagne metálico esculpido en relieve */}
            <motion.div
              animate={
                isOpening
                  ? { scale: 0.45, opacity: 0, y: -10 }
                  : { scale: 1, opacity: 1, y: 0 }
              }
              transition={{ duration: 0.36 }}
              className="pointer-events-none absolute top-[55%] left-1/2 z-35 flex h-[70px] w-[70px] -translate-x-1/2 -translate-y-1/2 items-center justify-center transition-transform duration-300 group-hover:scale-105"
            >
              <svg
                viewBox="0 0 80 80"
                fill="none"
                className="h-full w-full drop-shadow-[0_12px_20px_rgba(6,20,15,0.78)]"
              >
                <defs>
                  <radialGradient id="waxChampOuter" cx="38%" cy="32%" r="68%">
                    <stop offset="0%" stopColor="#F5F0E5" />
                    <stop offset="45%" stopColor="#C5A46D" />
                    <stop offset="85%" stopColor="#9A7945" />
                    <stop offset="100%" stopColor="#6D5328" />
                  </radialGradient>
                  <radialGradient id="waxChampInner" cx="62%" cy="66%" r="68%">
                    <stop offset="0%" stopColor="#DFC492" />
                    <stop offset="70%" stopColor="#C5A46D" />
                    <stop offset="100%" stopColor="#856635" />
                  </radialGradient>
                </defs>
                <path
                  d="M40,4 C49,4 58,7 64,13 C72,19 75,29 75,39 C76,49 71,60 63,66 C56,73 46,76 37,75 C26,75 16,70 11,62 C5,54 4,43 5,34 C6,24 12,14 20,9 C27,5 33,4 40,4 Z"
                  fill="url(#waxChampOuter)"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="25"
                  fill="url(#waxChampInner)"
                  stroke="#F5F0E5"
                  strokeOpacity="0.65"
                  strokeWidth="1.2"
                />
              </svg>
              <span className="absolute font-script text-3xl leading-none text-[#183D30] drop-shadow-[0_1px_0_rgba(245,240,229,0.7)]">
                {initialLetter}
              </span>
            </motion.div>

            {/* Flores de loto (#D9B5A9) y nenúfares reales abrazando la base del sobre */}
            {!isOpening && (
              <>
                <div className="pointer-events-none absolute -bottom-7 -left-8 z-35 w-28 @[560px]:w-32">
                  <TianaLotusCluster className="w-full" />
                </div>
                <div className="pointer-events-none absolute -right-6 -bottom-5 z-35 w-24 @[560px]:w-28">
                  <TianaLilypads flipX className="w-full" />
                </div>
              </>
            )}
          </div>
        </motion.button>
      </div>

      {/* Botón metálico Champagne (#C5A46D) inferior */}
      <div className="relative z-10 space-y-2">
        <button
          type="button"
          onClick={onOpen}
          disabled={isOpening}
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#F5F0E5]/65 bg-gradient-to-r from-[#E6CDA0] via-[#C5A46D] to-[#A8844A] px-7 py-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#183D30] shadow-[0_14px_30px_-8px_rgba(197,164,109,0.55)] transition-all hover:brightness-105 disabled:opacity-70"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#183D30]" />
          {isOpening ? "Abriendo invitación..." : "Toca la carta para abrir"}
        </button>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D9B5A9]">
          {fechaLegible}
        </p>
      </div>
    </motion.div>
  );
}
