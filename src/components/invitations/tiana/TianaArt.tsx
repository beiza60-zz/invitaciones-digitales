"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Ornamentos de alta joyería y botánica real para Encanto del Bayou · Tiana:
 * - Flores de loto rosa (#D9B5A9) y lirios de agua marfil (#F5F0E5) en 1024px HD
 * - Marcos victorianos, tiaras y divisores vectoriales 4K en oro 24K multicapa
 * - Fondo oscuro texturizado en verde bosque profundo (#071912 -> #183D30)
 */

export function TianaLotusCluster({
  flipX = false,
  className,
}: {
  flipX?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative aspect-square w-32 select-none @[560px]:w-40",
        flipX && "-scale-x-100",
        className,
      )}
    >
      <Image
        src="/images/tiana/lotus-cluster.png"
        alt=""
        fill
        sizes="190px"
        className="object-contain drop-shadow-[0_16px_28px_rgba(3,10,7,0.88)]"
      />
    </div>
  );
}

export function TianaIvoryLotusCluster({
  flipX = false,
  className,
}: {
  flipX?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative aspect-square w-32 select-none @[560px]:w-40",
        flipX && "-scale-x-100",
        className,
      )}
    >
      <Image
        src="/images/tiana/lotus-ivory-cluster.png"
        alt=""
        fill
        sizes="190px"
        className="object-contain drop-shadow-[0_16px_28px_rgba(3,10,7,0.88)]"
      />
    </div>
  );
}

/**
 * Tiara de alta joyería 4K en oro 24K esculpido con perlas marfil y esmeralda central.
 */
export function TianaRoyalTiara({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 70"
      fill="none"
      className={cn(
        "mx-auto h-10 w-28 select-none drop-shadow-[0_6px_14px_rgba(0,0,0,0.75)] @[560px]:h-12 @[560px]:w-32",
        className,
      )}
    >
      <defs>
        <linearGradient
          id="tiara24k"
          x1="15"
          y1="8"
          x2="165"
          y2="64"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#9C6F1E" />
          <stop offset="25%" stopColor="#F5DDA0" />
          <stop offset="50%" stopColor="#FFF7D8" />
          <stop offset="75%" stopColor="#D6A84C" />
          <stop offset="100%" stopColor="#8E6015" />
        </linearGradient>
        <radialGradient id="emeraldGem" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#4CAF7D" />
          <stop offset="55%" stopColor="#245B43" />
          <stop offset="100%" stopColor="#0C241B" />
        </radialGradient>
      </defs>
      {/* Aro base doble perlado */}
      <path
        d="M22,58 C62,48 118,48 158,58"
        stroke="url(#tiara24k)"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M28,53 C64,44 116,44 152,53"
        stroke="url(#tiara24k)"
        strokeWidth="1.2"
        strokeOpacity="0.8"
      />
      {/* Arcos victorianos entrelazados */}
      <path
        d="M26,56 C30,38 44,33 50,48 C56,28 70,22 76,44 C80,18 90,10 90,10 C90,10 100,18 104,44 C110,22 124,28 130,48 C136,33 150,38 154,56"
        stroke="url(#tiara24k)"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M60,46 C68,30 112,30 120,46 M78,43 C83,24 97,24 102,43"
        stroke="url(#tiara24k)"
        strokeWidth="1.2"
      />
      {/* Gema marquesa central y perlas */}
      <path
        d="M90,12 L96,23 L90,34 L84,23 Z"
        fill="url(#emeraldGem)"
        stroke="url(#tiara24k)"
        strokeWidth="1.4"
      />
      <circle cx="90" cy="7" r="3" fill="#FFF7D8" />
      <circle cx="63" cy="24" r="2.2" fill="#F5DDA0" />
      <circle cx="117" cy="24" r="2.2" fill="#F5DDA0" />
      <circle cx="39" cy="36" r="1.8" fill="#F5DDA0" />
      <circle cx="141" cy="36" r="1.8" fill="#F5DDA0" />
      <circle cx="90" cy="44" r="2.6" fill="#FFF7D8" />
    </svg>
  );
}

/**
 * Retrato en marco victoriano ovalado 4K en oro 24K esculpido con perlas y difuminado suave.
 */
export function TianaVictorianPortrait({
  src,
  alt,
  priority = false,
  className,
}: {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative mx-auto aspect-[0.78/1] w-[82%] max-w-[306px] @[560px]:max-w-[342px]",
        className,
      )}
    >
      {/* Halo dorado cálido detrás del camafeo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full bg-radial from-[#E6C267]/28 via-[#183D30]/35 to-transparent blur-2xl"
      />

      {/* Fotografía en recorte ovalado con desvanecido suave */}
      <div className="absolute inset-x-[9%] top-[12%] bottom-[9%] overflow-hidden rounded-[50%] bg-[#091E16] shadow-[0_26px_65px_-16px_rgba(0,0,0,0.92)]">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 680px) 76vw, 310px"
          className="object-cover object-top"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[50%] shadow-[inset_0_0_28px_10px_rgba(8,24,18,0.68)]"
        />
      </div>

      {/* Marco ornamental victoriano 4K en oro 24K superpuesto */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 410"
        fill="none"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full drop-shadow-[0_14px_24px_rgba(0,0,0,0.82)]"
      >
        <defs>
          <linearGradient
            id="victorianGoldBevel"
            x1="20"
            y1="10"
            x2="300"
            y2="400"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFF7D8" />
            <stop offset="28%" stopColor="#DFB459" />
            <stop offset="52%" stopColor="#9A6B19" />
            <stop offset="76%" stopColor="#F5DE99" />
            <stop offset="100%" stopColor="#7C5310" />
          </linearGradient>
        </defs>
        {/* Anillos principales biselados */}
        <ellipse
          cx="160"
          cy="212"
          rx="133"
          ry="163"
          stroke="url(#victorianGoldBevel)"
          strokeWidth="5.2"
        />
        <ellipse
          cx="160"
          cy="212"
          rx="125"
          ry="155"
          stroke="#FFF7D8"
          strokeOpacity="0.65"
          strokeWidth="1"
        />
        <ellipse
          cx="160"
          cy="212"
          rx="140"
          ry="170"
          stroke="url(#victorianGoldBevel)"
          strokeWidth="1.8"
          strokeDasharray="2 7"
          strokeLinecap="round"
        />
        {/* Cresta flor de lis superior */}
        <path
          d="M160,12 C168,26 171,36 160,48 C149,36 152,26 160,12 Z M132,46 C138,31 151,33 156,47 M188,46 C182,31 169,33 164,47 M114,54 C124,42 138,44 146,52 M206,54 C196,42 182,44 174,52"
          stroke="url(#victorianGoldBevel)"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="#245B43"
          fillOpacity="0.45"
        />
        <circle cx="160" cy="8" r="3" fill="#FFF7D8" />
        {/* Remate inferior */}
        <path
          d="M160,400 C166,390 168,382 160,375 C152,382 154,390 160,400 Z M138,378 C144,387 152,387 158,378 M182,378 C176,387 168,387 162,378"
          stroke="url(#victorianGoldBevel)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Puntas cardinales */}
        <circle cx="27" cy="212" r="3.5" fill="#FFF7D8" />
        <circle cx="293" cy="212" r="3.5" fill="#FFF7D8" />
      </svg>
    </div>
  );
}

/**
 * Medallón circular 4K en oro 24K y terciopelo oscuro para Padres.
 */
export function TianaMonogramMedallion({ initial }: { initial: string }) {
  return (
    <div className="relative mx-auto flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
      <svg
        viewBox="0 0 120 120"
        fill="none"
        className="h-full w-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.75)]"
      >
        <defs>
          <linearGradient
            id="medallionGold24k"
            x1="0"
            y1="0"
            x2="120"
            y2="120"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFF7D8" />
            <stop offset="38%" stopColor="#DFB459" />
            <stop offset="72%" stopColor="#9C6D19" />
            <stop offset="100%" stopColor="#F5DE99" />
          </linearGradient>
        </defs>
        <circle
          cx="60"
          cy="60"
          r="53"
          fill="#0B2219"
          fillOpacity="0.88"
          stroke="url(#medallionGold24k)"
          strokeWidth="2.4"
        />
        <circle
          cx="60"
          cy="60"
          r="46"
          stroke="url(#medallionGold24k)"
          strokeOpacity="0.7"
          strokeWidth="1"
          strokeDasharray="2.5 3.5"
        />
        <circle cx="60" cy="7" r="2.5" fill="#FFF7D8" />
        <circle cx="60" cy="113" r="2.5" fill="#FFF7D8" />
        <circle cx="7" cy="60" r="2.5" fill="#FFF7D8" />
        <circle cx="113" cy="60" r="2.5" fill="#FFF7D8" />
      </svg>
      <span className="absolute font-script text-4xl text-[#F5DDA0] drop-shadow-xs">
        {initial}
      </span>
    </div>
  );
}

/**
 * Divisor ornamental 4K en oro 24K esculpido con flor de loto o flor de lis.
 */
export function TianaDivider({
  variant = "lotus",
  className,
}: {
  variant?: "lotus" | "fleur";
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "mx-auto flex max-w-[260px] items-center justify-center gap-3",
        className,
      )}
    >
      <span className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-[#C5A46D] to-[#FFF2B2]" />
      {variant === "fleur" ? (
        <svg
          viewBox="0 0 44 26"
          fill="none"
          className="h-5 w-8 shrink-0 drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]"
        >
          <defs>
            <linearGradient
              id="divFleur"
              x1="0"
              y1="0"
              x2="44"
              y2="26"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FFF6CC" />
              <stop offset="50%" stopColor="#E6BC5A" />
              <stop offset="100%" stopColor="#A6761D" />
            </linearGradient>
          </defs>
          <path
            d="M22,2 C26,9 26,15 22,23 C18,15 18,9 22,2 Z M8,16 C10,10 16,10 20,17 C16,17 12,17 8,16 Z M36,16 C34,10 28,10 24,17 C28,17 32,17 36,16 Z M14,19 H30"
            fill="url(#divFleur)"
            stroke="#FFF7D8"
            strokeOpacity="0.6"
            strokeWidth="0.6"
          />
        </svg>
      ) : (
        <svg
          viewBox="0 0 40 24"
          fill="none"
          className="h-4.5 w-7.5 shrink-0 drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]"
        >
          <defs>
            <linearGradient
              id="divLotus"
              x1="0"
              y1="0"
              x2="40"
              y2="24"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FFF6CC" />
              <stop offset="50%" stopColor="#E6BC5A" />
              <stop offset="100%" stopColor="#A6761D" />
            </linearGradient>
          </defs>
          <path
            d="M20,21 C12,20 5,14 6,7 C11,8 16,13 20,21 Z M20,21 C28,20 35,14 34,7 C29,8 24,13 20,21 Z M20,21 C15,16 15,8 20,2 C25,8 25,16 20,21 Z"
            fill="url(#divLotus)"
          />
        </svg>
      )}
      <span className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent via-[#C5A46D] to-[#FFF2B2]" />
    </div>
  );
}

/**
 * Emblema circular en vidrio esmeralda oscuro (#0A2118) y aro oro 24K.
 */
export function TianaGoldCrest({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex max-w-xs items-center justify-center gap-3.5">
      <span className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent to-[#E8C572]/85" />
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#F5DDA0]/80 bg-gradient-to-b from-[#164131] to-[#081A13] text-[#FFF3C4] shadow-[inset_0_1px_1px_rgba(255,248,215,0.45),0_10px_24px_-6px_rgba(0,0,0,0.85)] backdrop-blur-sm">
        {children}
      </span>
      <span className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent to-[#E8C572]/85" />
    </div>
  );
}

/**
 * Destellos champagne y oro cálido suaves en suspensión.
 */
export function BayouFireflyField({ animated = true }: { animated?: boolean }) {
  const motes = [
    { top: "9%", left: "11%", size: 5, blur: false, delay: 0 },
    { top: "18%", left: "86%", size: 7, blur: true, delay: 0.7 },
    { top: "36%", left: "7%", size: 4, blur: false, delay: 1.3 },
    { top: "50%", left: "91%", size: 6, blur: true, delay: 0.4 },
    { top: "70%", left: "9%", size: 6, blur: false, delay: 1.1 },
    { top: "82%", left: "87%", size: 5, blur: true, delay: 1.6 },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {motes.map((m, idx) => (
        <motion.span
          key={idx}
          style={{ top: m.top, left: m.left, width: m.size, height: m.size }}
          animate={
            animated
              ? {
                  opacity: [0.3, 0.95, 0.35],
                  y: [0, -8, 0],
                  scale: [0.9, 1.25, 0.9],
                }
              : undefined
          }
          transition={{
            duration: 3.8,
            delay: m.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={cn(
            "absolute rounded-full bg-[#FFF5D0] shadow-[0_0_14px_3px_rgba(232,197,114,0.85)]",
            m.blur && "blur-[1px]",
          )}
        />
      ))}
    </div>
  );
}

/**
 * Ilustración lineal minimalista de etiqueta formal en oro 24K (#F5DDA0).
 */
export function TianaDressCodeLines() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 116 68"
      fill="none"
      className="h-12 w-auto select-none text-[#F2D382]"
    >
      <path
        d="M17 16 L27 12 L32 20 L37 12 L47 16 L50 36 L43 38 L41 28 L41 60 L23 60 L23 28 L21 38 L14 36 Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
        fill="#0B2219"
        fillOpacity="0.85"
      />
      <path d="M27 12 L32 27 L37 12" stroke="currentColor" strokeWidth="1" />
      <path
        d="M78 14 L82 26 L90 26 L94 14 L90 31 C102 41 106 53 108 61 L64 61 C66 53 70 41 82 31 Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
        fill="#164131"
        fillOpacity="0.85"
      />
      <path d="M81 31 L91 31" stroke="#FFF4C8" strokeWidth="1" />
    </svg>
  );
}
