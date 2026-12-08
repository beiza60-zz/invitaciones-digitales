"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import {
  BayouFireflyField,
  TianaDivider,
  TianaHangingLantern,
  TianaLuxeCornerBouquet,
  TianaRoyalTiara,
  TianaWillowCanopy,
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

/** Destellos oro 24K en profundidad al abrir las puertas reales 3D. */
const DEPTH_SPARKLES = [
  { x: -130, y: -210, size: 18, blur: 3, delay: 0.22 },
  { x: 135, y: -225, size: 16, blur: 2, delay: 0.26 },
  { x: -58, y: -275, size: 14, blur: 0, delay: 0.3 },
  { x: 54, y: -285, size: 15, blur: 0, delay: 0.33 },
  { x: 0, y: -195, size: 20, blur: 2, delay: 0.2 },
  { x: -165, y: -120, size: 11, blur: 1, delay: 0.36 },
  { x: 168, y: -125, size: 12, blur: 0, delay: 0.39 },
  { x: -96, y: -155, size: 9, blur: 0, delay: 0.42 },
  { x: 98, y: -160, size: 10, blur: 1, delay: 0.44 },
  { x: -24, y: -115, size: 12, blur: 0, delay: 0.47 },
  { x: 34, y: -105, size: 9, blur: 2, delay: 0.5 },
  { x: -125, y: 65, size: 9, blur: 0, delay: 0.54 },
  { x: 125, y: 65, size: 9, blur: 0, delay: 0.56 },
];

/** Estilo reutilizable de botón en oro metálico 24K cepillado con bisel real. */
export const GOLD_LUXURY_BUTTON_CLASS =
  "border border-[#FFF4C2]/80 bg-[linear-gradient(135deg,#9E6F1D_0%,#E8C771_22%,#FFF6CF_46%,#CFA042_66%,#8F6214_88%,#F0D284_100%)] text-[#0E1E16] font-bold [text-shadow:0_1px_0_rgba(255,250,225,0.7)] shadow-[inset_0_1.5px_1px_rgba(255,253,235,0.92),inset_0_-2px_4px_rgba(88,54,6,0.7),0_16px_32px_-8px_rgba(0,0,0,0.85),0_0_22px_-4px_rgba(232,199,113,0.45)] transition-all hover:brightness-108 active:scale-[0.985]";

/**
 * Portada formato Díptico Real ("Gatefold Puertas Reales en Terciopelo Esmeralda") con:
 * - Puertas dobles verticales texturizadas (`gatefold-left-3d.png`, `gatefold-right-3d.png`)
 * - Banda satinada en cintura (`belly-band-3d.png`) con filo oro
 * - Sello de lacre real laureado con relieve 3D (`wax-seal-crest-3d.png`)
 * - Tarjeta interior Marfil con retrato protagonista que emerge al abrir ambas puertas en 3D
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
      key="tiana-gatefold-cover"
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
      className="relative flex min-h-[750px] flex-col items-center justify-between overflow-hidden bg-[#061610] px-4 pt-6 pb-10 text-center @[560px]:px-8"
    >
      {/* Escena nocturna real del castillo reflejado + sauces llorones */}
      <Image
        src="/images/tiana/bayou-castle-hero.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none object-cover object-center opacity-82"
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-0">
        <TianaWillowCanopy />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#05120D]/56 via-[#081D15]/28 to-[#040F0A]/92"
      />

      {/* Faroles encendidos en esquinas seguras (dentro de márgenes visibles, sin cortes) */}
      <div className="pointer-events-none absolute top-3 left-2 z-1 opacity-92 @[560px]:left-5">
        <TianaHangingLantern flipX className="w-12 @[560px]:w-18" />
      </div>
      <div className="pointer-events-none absolute top-3 right-2 z-1 opacity-92 @[560px]:right-5">
        <TianaHangingLantern className="w-12 @[560px]:w-18" />
      </div>

      <BayouFireflyField animated={!prefersReducedMotion} />

      {/* Doble marco fino en oro cepillado */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-[2rem] border border-[#E5C168]/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-[1.75rem] border border-[#FFF5D2]/16"
      />

      {/* Cabecera caligráfica con corona real de realeza */}
      <motion.div
        animate={
          isOpening && !prefersReducedMotion
            ? { y: -10, opacity: 0.55 }
            : { y: 0, opacity: 1 }
        }
        transition={{ duration: 0.6 }}
        className="relative z-10 mt-1 space-y-1.5 px-6"
      >
        <TianaRoyalTiara className="w-30 @[560px]:w-38" />
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.32em] text-[#F2D382]">
          {etiquetaSuperior || "Mis XV años"}
        </p>
        <p className="font-script text-[clamp(3rem,10.5vw,4.4rem)] leading-[0.95] text-[#FAF3E6] drop-shadow-[0_6px_24px_rgba(0,0,0,0.92)]">
          {tituloPrincipal}
        </p>
        <TianaDivider variant="fleur" className="w-40 pt-0.5 @[560px]:w-48" />
      </motion.div>

      {/* FORMATO DÍPTICO VERTICAL 3D ("Puertas Reales") */}
      <div
        className="relative z-20 my-5 w-full max-w-[300px] @[560px]:max-w-[340px]"
        style={{ perspective: "1550px" }}
      >
        {/* Estallido 4D de destellos oro 24K al abrir */}
        {isOpening && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center"
          >
            {DEPTH_SPARKLES.map((f, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 0, y: 0, scale: 0.2 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: [0, 1, 0], scale: 1 }
                    : {
                        opacity: [0, 1, 1, 0.9, 0],
                        x: [0, f.x * 0.42, f.x * 0.85, f.x * 1.15],
                        y: [0, f.y * 0.45, f.y * 0.9, f.y * 1.15],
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
                className="absolute rounded-full bg-radial from-[#FFF8DC] via-[#E8C56E] to-[#A1731C] shadow-[0_0_24px_6px_rgba(232,197,110,0.92)]"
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
          {/* Sombra ambiental real debajo del díptico */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 -bottom-4 -z-10 h-10 rounded-full bg-black/85 blur-xl"
          />

          <div
            aria-hidden="true"
            className="relative aspect-[0.73/1] w-full rounded-[22px] shadow-[0_38px_80px_-14px_rgba(0,0,0,0.96),0_12px_28px_-6px_rgba(232,197,110,0.22)] transition-transform duration-500 group-hover:-translate-y-1.5"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Base del folleto interior forrada en oro antiguo y esmeralda */}
            <div className="absolute inset-0 overflow-hidden rounded-[22px] border border-[#E6C267]/85 bg-gradient-to-b from-[#664A15] via-[#133326] to-[#081A13]" />

            {/* Tarjeta interior vertical Marfil (#F5F0E5) con retrato arqueado que surge hacia el invitado */}
            <motion.div
              animate={
                isOpening
                  ? {
                      scale: prefersReducedMotion ? 1.02 : 1.05,
                      z: 36,
                    }
                  : { scale: 0.94, z: 0 }
              }
              transition={{
                duration: 0.95,
                delay: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute inset-2.5 z-10 flex flex-col items-center justify-between overflow-hidden rounded-[18px] border border-[#CFA042]/90 bg-gradient-to-br from-[#FCF9F2] via-[#F5EFE2] to-[#E6D6B8] px-4 py-5 text-center shadow-[0_20px_42px_rgba(0,0,0,0.7)]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 rounded-[13px] border border-[#C5A46D]/55"
              />
              <p className="relative z-10 font-mono text-[8.5px] font-semibold uppercase tracking-[0.26em] text-[#7D5B1C]">
                Estás invitado
              </p>
              <div className="relative z-10 h-44 w-32 overflow-hidden rounded-t-full rounded-b-xl border-2 border-[#CFA042] shadow-md @[560px]:h-52 @[560px]:w-38">
                <Image
                  src={heroSrc}
                  alt=""
                  fill
                  sizes="170px"
                  className="object-cover object-top"
                />
              </div>
              <div className="relative z-10 space-y-0.5">
                <p className="font-script text-3xl text-[#0E241C]">
                  {tituloPrincipal}
                </p>
                <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-[#245B43]">
                  {fechaLegible}
                </p>
              </div>
            </motion.div>

            {/* PUERTA IZQUIERDA EN TERCIOPELO ESMERALDA TEXTURIZADO (`gatefold-left-3d.png`) */}
            <motion.div
              animate={
                isOpening
                  ? { rotateY: prefersReducedMotion ? -25 : -156, opacity: 0.85 }
                  : { rotateY: 0, opacity: 1 }
              }
              transition={{
                duration: 1.05,
                delay: 0.25,
                ease: [0.4, 0, 0.2, 1],
              }}
              style={{
                transformOrigin: "left center",
                transformStyle: "preserve-3d",
              }}
              className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 overflow-hidden rounded-l-[22px]"
            >
              <Image
                src="/images/tiana/gatefold-left-3d.png"
                alt=""
                fill
                priority
                sizes="200px"
                className="object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `radial-gradient(circle at ${tilt.sheenX}% ${tilt.sheenY}%, rgba(255,246,205,0.16) 0%, transparent 56%)`,
                }}
              />
            </motion.div>

            {/* PUERTA DERECHA EN TERCIOPELO ESMERALDA TEXTURIZADO (`gatefold-right-3d.png`) */}
            <motion.div
              animate={
                isOpening
                  ? { rotateY: prefersReducedMotion ? 25 : 156, opacity: 0.85 }
                  : { rotateY: 0, opacity: 1 }
              }
              transition={{
                duration: 1.05,
                delay: 0.25,
                ease: [0.4, 0, 0.2, 1],
              }}
              style={{
                transformOrigin: "right center",
                transformStyle: "preserve-3d",
              }}
              className="pointer-events-none absolute inset-y-0 right-0 z-20 w-1/2 overflow-hidden rounded-r-[22px]"
            >
              <Image
                src="/images/tiana/gatefold-right-3d.png"
                alt=""
                fill
                priority
                sizes="200px"
                className="object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `radial-gradient(circle at ${tilt.sheenX}% ${tilt.sheenY}%, rgba(255,246,205,0.16) 0%, transparent 56%)`,
                }}
              />
            </motion.div>

            {/* BANDA SATINADA EN CINTURA (`belly-band-3d.png`) QUE ENVUELVE EL DÍPTICO */}
            <motion.div
              animate={
                isOpening
                  ? { scaleX: 1.12, opacity: 0 }
                  : { scaleX: 1, opacity: 1 }
              }
              transition={{ duration: 0.42 }}
              className="pointer-events-none absolute inset-x-[-2px] top-1/2 z-30 h-[20%] -translate-y-1/2"
            >
              <Image
                src="/images/tiana/belly-band-3d.png"
                alt=""
                fill
                priority
                sizes="400px"
                className="object-fill"
              />
            </motion.div>

            {/* SELLO DE LACRE BARROCO LAUREADO EN ORO 3D REAL (`wax-seal-crest-3d.png`) */}
            <motion.div
              animate={
                isOpening
                  ? { scale: 0.45, opacity: 0, y: -12 }
                  : { scale: 1, opacity: 1, y: 0 }
              }
              transition={{ duration: 0.38 }}
              className="pointer-events-none absolute top-1/2 left-1/2 z-35 flex h-[96px] w-[96px] -translate-x-1/2 -translate-y-1/2 items-center justify-center transition-transform duration-300 group-hover:scale-105 @[560px]:h-[106px] @[560px]:w-[106px]"
            >
              <Image
                src="/images/tiana/wax-seal-crest-3d.png"
                alt=""
                fill
                priority
                sizes="120px"
                className="object-contain"
              />
              <span className="relative z-10 font-script text-[2.2rem] leading-none text-[#452B05] [text-shadow:0_1px_1px_rgba(255,246,204,0.75),0_-1px_0_rgba(58,34,2,0.5)] @[560px]:text-[2.4rem]">
                {initialLetter}
              </span>
            </motion.div>
          </div>
        </motion.button>
      </div>

      {/* Arreglos florales cohesivos en esquinas inferiores abrazando el doble marco dorado */}
      <TianaLuxeCornerBouquet
        corner="bottom-left"
        className="pointer-events-none absolute bottom-3 left-2.5 z-10 w-24 opacity-95 @[560px]:bottom-4 @[560px]:left-4 @[560px]:w-32"
      />
      <TianaLuxeCornerBouquet
        corner="bottom-right"
        className="pointer-events-none absolute right-2.5 bottom-3 z-10 w-24 opacity-95 @[560px]:right-4 @[560px]:bottom-4 @[560px]:w-32"
      />

      {/* Botón dorado cepillado + fecha al pie sin tapar el sello */}
      <div className="relative z-20 flex flex-col items-center gap-2.5 pb-4">
        <button
          type="button"
          onClick={onOpen}
          disabled={isOpening}
          className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-8 py-2.5 text-[11px] uppercase tracking-[0.22em] disabled:opacity-70 ${GOLD_LUXURY_BUTTON_CLASS}`}
        >
          <Sparkles className="h-3.5 w-3.5 text-[#14261D]" />
          {isOpening ? "Abriendo invitación..." : "Toca el sello para abrir"}
        </button>

        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D9B5A9]">
          {fechaLegible}
        </p>
      </div>
    </motion.div>
  );
}
