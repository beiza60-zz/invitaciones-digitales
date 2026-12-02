"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import {
  BayouFireflyField,
  TianaFloralCorner,
  TianaLotusCluster,
  TianaTiaraLineCrest,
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

/** Partículas luminosas en 3 planos de profundidad (primer plano desenfocado, medio y fondo). */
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
 * Portada 4D interactiva realista con textura de papel esmeralda profundo,
 * inclinación 3D al movimiento, reflejo metálico dorado especular,
 * sello de lacre esculpido en relieve y ramilletes florales botánicos reales.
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
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 9,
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
      className="relative flex min-h-[680px] flex-col items-center justify-between overflow-hidden bg-[#080F0A] px-4 pt-7 pb-10 text-center @[560px]:px-8"
    >
      {/* Fondo fotográfico nocturno real con castillo iluminado, selva y nenúfares */}
      <Image
        src="/images/tiana/bayou-castle-hero.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none object-cover opacity-82"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#070D09]/45 via-[#070D09]/30 to-[#050906]/78"
      />

      {/* Guirnaldas florales botánicas reales en esquinas superiores */}
      <div className="pointer-events-none absolute -top-4 -left-8 z-0 opacity-80">
        <TianaFloralCorner position="top-left" />
      </div>
      <div className="pointer-events-none absolute -top-4 -right-8 z-0 opacity-80">
        <TianaFloralCorner position="top-right" />
      </div>

      <BayouFireflyField animated={!prefersReducedMotion} />

      {/* Marco fino interior dorado */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-[2rem] border border-[#E5C277]/28"
      />

      {/* Cabecera caligráfica dorada */}
      <motion.div
        animate={
          isOpening && !prefersReducedMotion
            ? { y: -12, opacity: 0.45 }
            : { y: 0, opacity: 1 }
        }
        transition={{ duration: 0.6 }}
        className="relative z-10 mt-2 space-y-2"
      >
        <TianaTiaraLineCrest />
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#E5C277]">
          {etiquetaSuperior || "Mis XV años"}
        </p>
        <p className="font-script text-[clamp(2.9rem,11vw,4.3rem)] leading-[0.96] text-[#FAF0CA] drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
          {tituloPrincipal}
        </p>
      </motion.div>

      {/* Carta / Sobre 4D interactivo */}
      <div
        className="relative z-20 my-6 w-full max-w-[348px] @[560px]:max-w-[395px]"
        style={{ perspective: "1400px" }}
      >
        {/* Estallido 4D de partículas doradas en múltiples profundidades al abrir */}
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
                className="absolute rounded-full bg-radial from-[#FFFDE3] via-[#F7DF7E] to-[#C89D3D] shadow-[0_0_22px_6px_rgba(247,223,126,0.9)]"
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
          {/* Sombra ambiental proyectada debajo del sobre */}
          <div
            aria-hidden="true"
            className="relative aspect-[1.42/1] w-full rounded-2xl shadow-[0_38px_80px_-16px_rgba(0,0,0,0.95),0_14px_30px_-10px_rgba(0,0,0,0.8)] transition-transform duration-500 group-hover:-translate-y-1"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Interior forrado dorado-esmeralda visible al levantar la solapa */}
            <div className="absolute inset-0 overflow-hidden rounded-2xl border border-[#E5C277]/75 bg-gradient-to-b from-[#3A301A] via-[#1B2B1E] to-[#0B150E]" />

            {/* Tarjeta interior grabada con retrato miniatura + nombre + fecha que emerge */}
            <motion.div
              animate={
                isOpening
                  ? { y: prefersReducedMotion ? -20 : -112, scale: 1.04 }
                  : { y: 0, scale: 0.96 }
              }
              transition={{
                duration: 0.98,
                delay: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute inset-x-4 top-3 bottom-3 z-10 flex items-center gap-3.5 overflow-hidden rounded-xl border border-[#C99F45]/90 bg-gradient-to-br from-[#FFFDF7] via-[#F7EFE0] to-[#EADAB8] px-4 py-3 text-left shadow-[0_16px_35px_rgba(0,0,0,0.55)]"
            >
              {/* Marco fino doble interior de la tarjeta */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-1.5 rounded-lg border border-[#C99F45]/45"
              />
              <div className="relative h-20 w-14 shrink-0 overflow-hidden rounded-t-full rounded-b-md border border-[#C99F45] shadow-xs">
                <Image
                  src={heroSrc}
                  alt=""
                  fill
                  sizes="60px"
                  className="object-cover object-top"
                />
              </div>
              <div className="relative z-10 min-w-0 flex-1">
                <p className="font-mono text-[8.5px] uppercase tracking-[0.24em] text-[#5B451B]">
                  Estás invitado
                </p>
                <p className="mt-0.5 truncate font-script text-2xl text-[#132216]">
                  {tituloPrincipal}
                </p>
                <p className="mt-0.5 font-mono text-[8.5px] uppercase tracking-[0.16em] text-[#5F4E2B]">
                  {fechaLegible}
                </p>
              </div>
            </motion.div>

            {/* Cuerpo frontal del sobre con textura papel algodón/terciopelo y sombras de pliegue */}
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
                      <feFuncA type="linear" slope="0.06" />
                    </feComponentTransfer>
                  </filter>
                  <linearGradient
                    id="envLeftVelvet"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#233E28" />
                    <stop offset="60%" stopColor="#162A1B" />
                    <stop offset="100%" stopColor="#0D1A10" />
                  </linearGradient>
                  <linearGradient
                    id="envRightVelvet"
                    x1="1"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#1E3623" />
                    <stop offset="60%" stopColor="#132517" />
                    <stop offset="100%" stopColor="#0B160D" />
                  </linearGradient>
                  <linearGradient
                    id="envBottomVelvet"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#27462D" />
                    <stop offset="50%" stopColor="#182E1D" />
                    <stop offset="100%" stopColor="#0E1D11" />
                  </linearGradient>
                  <linearGradient
                    id="goldFoilBorder"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#FFF0BA" />
                    <stop offset="50%" stopColor="#D4AA52" />
                    <stop offset="100%" stopColor="#9C7321" />
                  </linearGradient>
                </defs>

                <polygon
                  points="0,0 200,146 0,280"
                  fill="url(#envLeftVelvet)"
                  stroke="url(#goldFoilBorder)"
                  strokeOpacity="0.52"
                  strokeWidth="1.2"
                />
                <polygon
                  points="400,0 200,146 400,280"
                  fill="url(#envRightVelvet)"
                  stroke="url(#goldFoilBorder)"
                  strokeOpacity="0.52"
                  strokeWidth="1.2"
                />
                {/* Sombra interior proyectada por la solapa superior cerrada */}
                <polygon
                  points="0,280 200,130 400,280"
                  fill="url(#envBottomVelvet)"
                  stroke="url(#goldFoilBorder)"
                  strokeOpacity="0.72"
                  strokeWidth="1.4"
                />
                {/* Textura sutil de papel fino */}
                <rect
                  width="400"
                  height="280"
                  filter="url(#velvetPaperGrain)"
                  opacity="0.9"
                />

                {/* Cintas de satén verde esmeralda colgando bajo el sello */}
                <path
                  d="M190,158 L184,254 L195,241 L200,254 L200,158 Z"
                  fill="#102114"
                  stroke="#E5C277"
                  strokeOpacity="0.75"
                  strokeWidth="0.9"
                />
                <path
                  d="M200,158 L200,254 L205,241 L216,254 L210,158 Z"
                  fill="#172D1C"
                  stroke="#E5C277"
                  strokeOpacity="0.75"
                  strokeWidth="0.9"
                />
              </svg>

              {/* Reflejo especular 4D dinámico sobre el sobre */}
              <div
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(circle at ${tilt.sheenX}% ${tilt.sheenY}%, rgba(250,240,202,0.16) 0%, transparent 55%)`,
                }}
              />
            </div>

            {/* Solapa triangular 3D con bisel dorado y sombra de profundidad */}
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
                className="h-full w-full drop-shadow-[0_14px_22px_rgba(0,0,0,0.72)]"
              >
                <defs>
                  <linearGradient
                    id="flap4DVelvet"
                    x1="0"
                    y1="0"
                    x2="0.4"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#2A4930" />
                    <stop offset="60%" stopColor="#1B3220" />
                    <stop offset="100%" stopColor="#122316" />
                  </linearGradient>
                </defs>
                <polygon
                  points="0,0 400,0 200,168"
                  fill="url(#flap4DVelvet)"
                  stroke="#E5C277"
                  strokeOpacity="0.88"
                  strokeWidth="1.6"
                />
                {/* Doble hilo dorado paralelo estilo alta papelería */}
                <polygon
                  points="14,7 386,7 200,159"
                  fill="none"
                  stroke="#F5DC9B"
                  strokeOpacity="0.35"
                  strokeWidth="0.7"
                />
              </svg>
            </motion.div>

            {/* Sello de lacre orgánico en relieve 3D con monograma */}
            <motion.div
              animate={
                isOpening
                  ? { scale: 0.45, opacity: 0, y: -10 }
                  : { scale: 1, opacity: 1, y: 0 }
              }
              transition={{ duration: 0.36 }}
              className="pointer-events-none absolute top-[55%] left-1/2 z-35 flex h-[68px] w-[68px] -translate-x-1/2 -translate-y-1/2 items-center justify-center transition-transform duration-300 group-hover:scale-105"
            >
              <svg
                viewBox="0 0 80 80"
                fill="none"
                className="h-full w-full drop-shadow-[0_12px_20px_rgba(0,0,0,0.85)]"
              >
                <defs>
                  <radialGradient id="waxGoldOuter" cx="38%" cy="32%" r="68%">
                    <stop offset="0%" stopColor="#FFF0B8" />
                    <stop offset="45%" stopColor="#D6AD50" />
                    <stop offset="85%" stopColor="#9A7220" />
                    <stop offset="100%" stopColor="#6D4E10" />
                  </radialGradient>
                  <radialGradient id="waxGoldInner" cx="62%" cy="66%" r="68%">
                    <stop offset="0%" stopColor="#E6C26D" />
                    <stop offset="70%" stopColor="#B88E34" />
                    <stop offset="100%" stopColor="#7C5A16" />
                  </radialGradient>
                </defs>
                {/* Contorno artesanal orgánico de cera lacrada */}
                <path
                  d="M40,4 C49,4 58,7 64,13 C72,19 75,29 75,39 C76,49 71,60 63,66 C56,73 46,76 37,75 C26,75 16,70 11,62 C5,54 4,43 5,34 C6,24 12,14 20,9 C27,5 33,4 40,4 Z"
                  fill="url(#waxGoldOuter)"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="25"
                  fill="url(#waxGoldInner)"
                  stroke="#FFF1BE"
                  strokeOpacity="0.6"
                  strokeWidth="1.2"
                />
              </svg>
              <span className="absolute font-script text-3xl leading-none text-[#2B1F06] drop-shadow-[0_1px_0_rgba(255,244,198,0.65)]">
                {initialLetter}
              </span>
            </motion.div>

            {/* Flores de loto reales abrazando las esquinas del sobre */}
            {!isOpening && (
              <>
                <div className="pointer-events-none absolute -bottom-7 -left-8 z-35 w-28 @[560px]:w-32">
                  <TianaLotusCluster className="w-full" />
                </div>
                <div className="pointer-events-none absolute -right-7 -bottom-6 z-35 w-24 @[560px]:w-28">
                  <TianaLotusCluster flipX className="w-full" />
                </div>
              </>
            )}
          </div>
        </motion.button>
      </div>

      {/* Botón dorado metálico inferior */}
      <div className="relative z-10 space-y-2">
        <button
          type="button"
          onClick={onOpen}
          disabled={isOpening}
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#FFF0BE]/65 bg-gradient-to-r from-[#EDD187] via-[#D8B25D] to-[#C2963E] px-7 py-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0E1810] shadow-[0_12px_28px_-8px_rgba(229,194,119,0.5)] transition-all hover:brightness-105 disabled:opacity-70"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#132115]" />
          {isOpening ? "Abriendo invitación..." : "Toca la carta para abrir"}
        </button>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E5C277]">
          {fechaLegible}
        </p>
      </div>
    </motion.div>
  );
}
