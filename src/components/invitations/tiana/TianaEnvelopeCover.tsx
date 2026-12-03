"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import {
  BayouFireflyField,
  TianaCornerBouquet,
  TianaDivider,
  TianaHangingLantern,
  TianaIvoryLotusPad,
  TianaMagnolia,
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

/** Destellos oro 24K en profundidad al abrir el sobre real. */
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

/** Estilo reutilizable de botón en oro metálico 24K cepillado con bisel real. */
export const GOLD_LUXURY_BUTTON_CLASS =
  "border border-[#FFF4C2]/80 bg-[linear-gradient(135deg,#9E6F1D_0%,#E8C771_22%,#FFF6CF_46%,#CFA042_66%,#8F6214_88%,#F0D284_100%)] text-[#0E1E16] font-bold [text-shadow:0_1px_0_rgba(255,250,225,0.7)] shadow-[inset_0_1.5px_1px_rgba(255,253,235,0.92),inset_0_-2px_4px_rgba(88,54,6,0.7),0_16px_32px_-8px_rgba(0,0,0,0.85),0_0_22px_-4px_rgba(232,199,113,0.45)] transition-all hover:brightness-108 active:scale-[0.985]";

/**
 * Portada 4D de ultra lujo con castillo nocturno real sobre lago de lotos,
 * farol antiguo dorado colgante, magnolia natural, corona de realeza 3D y sobre de terciopelo esmeralda.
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
      className="relative flex min-h-[710px] flex-col items-center justify-between overflow-hidden bg-[#061610] px-4 pt-6 pb-10 text-center @[560px]:px-8"
    >
      {/* Escena nocturna real del castillo reflejado + sauces llorones reales */}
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
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#05120D]/55 via-[#081D15]/25 to-[#040F0A]/90"
      />

      {/* Farol dorado real encendido en esquina superior derecha y magnolia en izquierda sin tapar textos */}
      <div className="pointer-events-none absolute -top-2 -left-8 z-1 opacity-90 @[560px]:left-2">
        <TianaMagnolia className="w-28 @[560px]:w-36" />
      </div>
      <div className="pointer-events-none absolute -top-1 -right-2 z-1 opacity-95 @[560px]:right-4">
        <TianaHangingLantern className="w-16 @[560px]:w-22" />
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
            ? { y: -12, opacity: 0.45 }
            : { y: 0, opacity: 1 }
        }
        transition={{ duration: 0.6 }}
        className="relative z-10 mt-1 space-y-1.5"
      >
        <TianaRoyalTiara />
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.32em] text-[#F2D382]">
          {etiquetaSuperior || "Mis XV años"}
        </p>
        <p className="font-script text-[clamp(3.1rem,11.5vw,4.6rem)] leading-[0.95] text-[#FAF3E6] drop-shadow-[0_6px_24px_rgba(0,0,0,0.92)]">
          {tituloPrincipal}
        </p>
        <TianaDivider variant="fleur" className="pt-0.5" />
      </motion.div>

      {/* Carta / Sobre 3D-4D real con texturas pre-renderizadas + arreglos botánicos equilibrados */}
      <div
        className="relative z-20 my-7 w-full max-w-[356px] @[560px]:max-w-[408px]"
        style={{ perspective: "1450px" }}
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
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 -bottom-5 -z-10 h-10 rounded-full bg-black/85 blur-xl"
          />

          <div
            aria-hidden="true"
            className="relative aspect-[1.428/1] w-full rounded-[18px] shadow-[0_36px_75px_-12px_rgba(0,0,0,0.96),0_10px_28px_-6px_rgba(232,197,110,0.2)] transition-transform duration-500 group-hover:-translate-y-1.5"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="absolute inset-0 overflow-hidden rounded-[18px] border border-[#E6C267]/80 bg-gradient-to-b from-[#664A15] via-[#133326] to-[#081A13]" />

            {/* Tarjeta interior Marfil (#F5F0E5) con retrato en arco real */}
            <motion.div
              animate={
                isOpening
                  ? { y: prefersReducedMotion ? -20 : -118, scale: 1.04 }
                  : { y: 0, scale: 0.96 }
              }
              transition={{
                duration: 0.98,
                delay: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute inset-x-4 top-3 bottom-3 z-10 flex items-center gap-3.5 overflow-hidden rounded-xl border border-[#CFA042]/90 bg-gradient-to-br from-[#FCF9F2] via-[#F5EFE2] to-[#E6D6B8] px-4 py-3 text-left shadow-[0_18px_38px_rgba(0,0,0,0.65)]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-1.5 rounded-lg border border-[#C5A46D]/55"
              />
              <div className="relative h-22 w-15 shrink-0 overflow-hidden rounded-t-full rounded-b-lg border border-[#CFA042] shadow-xs">
                <Image
                  src={heroSrc}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-cover object-top"
                />
              </div>
              <div className="relative z-10 min-w-0 flex-1">
                <p className="font-mono text-[8.5px] font-semibold uppercase tracking-[0.24em] text-[#7D5B1C]">
                  Estás invitado
                </p>
                <p className="mt-0.5 truncate font-script text-2xl text-[#0E241C]">
                  {tituloPrincipal}
                </p>
                <p className="mt-0.5 font-mono text-[8.5px] uppercase tracking-[0.16em] text-[#245B43]">
                  {fechaLegible}
                </p>
              </div>
            </motion.div>

            {/* Cuerpo frontal en textura terciopelo 3D real (`envelope-pocket-3d.png`) */}
            <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[18px]">
              <Image
                src="/images/tiana/envelope-pocket-3d.png"
                alt=""
                fill
                priority
                sizes="440px"
                className="object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(circle at ${tilt.sheenX}% ${tilt.sheenY}%, rgba(255,246,205,0.18) 0%, transparent 56%)`,
                }}
              />
            </div>

            {/* Solapa europea 3D texturizada con sombra real y filete dorado */}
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
              className="pointer-events-none absolute inset-x-0 top-0 h-[65%]"
            >
              <div className="relative h-full w-full">
                <Image
                  src="/images/tiana/envelope-flap-3d.png"
                  alt=""
                  fill
                  priority
                  sizes="440px"
                  className="object-fill"
                />
              </div>
            </motion.div>

            {/* Sello de lacre metálico 24K esculpido en relieve 3D real */}
            <motion.div
              animate={
                isOpening
                  ? { scale: 0.45, opacity: 0, y: -10 }
                  : { scale: 1, opacity: 1, y: 0 }
              }
              transition={{ duration: 0.36 }}
              className="pointer-events-none absolute top-[54.5%] left-1/2 z-35 flex h-[84px] w-[84px] -translate-x-1/2 -translate-y-1/2 items-center justify-center transition-transform duration-300 group-hover:scale-105 @[560px]:h-[92px] @[560px]:w-[92px]"
            >
              <Image
                src="/images/tiana/wax-seal-3d.png"
                alt=""
                fill
                sizes="100px"
                className="object-contain"
              />
              <span className="relative z-10 font-script text-[2.1rem] leading-none text-[#4A3007] [text-shadow:0_1px_1px_rgba(255,246,204,0.72),0_-1px_0_rgba(62,38,4,0.45)] @[560px]:text-[2.3rem]">
                {initialLetter}
              </span>
            </motion.div>

            {/* Arreglos de loto marfil sobre nenúfar y ramo loto-magnolia sin tapar el sello */}
            {!isOpening && (
              <>
                <div className="pointer-events-none absolute -bottom-8 -left-9 z-35 w-26 @[560px]:w-32">
                  <TianaIvoryLotusPad className="w-full" />
                </div>
                <div className="pointer-events-none absolute -right-9 -bottom-8 z-35 w-26 @[560px]:w-32">
                  <TianaCornerBouquet className="w-full" />
                </div>
              </>
            )}
          </div>
        </motion.button>
      </div>

      {/* Botón en oro metálico 24K cepillado */}
      <div className="relative z-10 space-y-2.5 pt-3">
        <button
          type="button"
          onClick={onOpen}
          disabled={isOpening}
          className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-8 py-2.5 text-[11px] uppercase tracking-[0.22em] disabled:opacity-70 ${GOLD_LUXURY_BUTTON_CLASS}`}
        >
          <Sparkles className="h-3.5 w-3.5 text-[#14261D]" />
          {isOpening ? "Abriendo invitación..." : "Toca la carta para abrir"}
        </button>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D9B5A9]">
          {fechaLegible}
        </p>
      </div>
    </motion.div>
  );
}
