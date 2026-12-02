"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Ornamentos fotorealistas para Encanto del Bayou · Tiana:
 * flores de loto rosado-marfil reales sobre nenúfares, follaje botánico esmeralda
 * de selva nocturna y filigrana fina de joyería en oro champagne.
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
        className="object-contain drop-shadow-[0_14px_26px_rgba(4,8,5,0.85)]"
      />
    </div>
  );
}

export function TianaFloralCluster({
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
        "pointer-events-none relative aspect-square w-36 select-none @[560px]:w-44",
        flipX && "-scale-x-100",
        className,
      )}
    >
      <Image
        src="/images/tiana/tiana-floral-cluster.png"
        alt=""
        fill
        sizes="190px"
        className="object-contain brightness-[0.88] contrast-[1.06] drop-shadow-[0_14px_24px_rgba(4,8,5,0.8)]"
      />
    </div>
  );
}

export function TianaFloralCorner({
  position,
  className,
}: {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  className?: string;
}) {
  const transformClass = {
    "top-left": "",
    "top-right": "-scale-x-100",
    "bottom-left": "-scale-y-100",
    "bottom-right": "scale-x-[-1] scale-y-[-1]",
  }[position];

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative h-44 w-34 select-none @[560px]:h-56 @[560px]:w-44",
        transformClass,
        className,
      )}
    >
      <Image
        src="/images/tiana/tiana-floral-corner.png"
        alt=""
        fill
        sizes="210px"
        className="object-contain object-top-left brightness-[0.86] contrast-[1.06] drop-shadow-[0_14px_24px_rgba(4,8,5,0.8)]"
      />
    </div>
  );
}

/**
 * Medallón circular dorado doble para los nombres de Padres (estilo camafeo real).
 */
export function TianaMonogramMedallion({ initial }: { initial: string }) {
  return (
    <div className="relative mx-auto flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
      <svg
        viewBox="0 0 120 120"
        fill="none"
        className="h-full w-full drop-shadow-[0_8px_18px_rgba(0,0,0,0.65)]"
      >
        <defs>
          <linearGradient
            id="medallionGoldRing"
            x1="0"
            y1="0"
            x2="120"
            y2="120"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FAF0BE" />
            <stop offset="50%" stopColor="#D4AA52" />
            <stop offset="100%" stopColor="#FAF0BE" />
          </linearGradient>
        </defs>
        <circle
          cx="60"
          cy="60"
          r="53"
          fill="#0B140D"
          fillOpacity="0.65"
          stroke="url(#medallionGoldRing)"
          strokeWidth="1.6"
        />
        <circle
          cx="60"
          cy="60"
          r="46"
          stroke="url(#medallionGoldRing)"
          strokeOpacity="0.6"
          strokeWidth="0.9"
          strokeDasharray="2.5 3"
        />
        <circle cx="60" cy="7" r="2.2" fill="#FAF0BE" />
        <circle cx="60" cy="113" r="2.2" fill="#FAF0BE" />
        <circle cx="7" cy="60" r="2.2" fill="#FAF0BE" />
        <circle cx="113" cy="60" r="2.2" fill="#FAF0BE" />
      </svg>
      <span className="absolute font-script text-4xl text-[#F5DC9B] drop-shadow-xs">
        {initial}
      </span>
    </div>
  );
}

/**
 * Líneas ovaladas finas en oro champagne alrededor del retrato protagonista.
 */
export function TianaOvalFiligreeFrame() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 420 700"
      fill="none"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 top-2 mx-auto h-[94%] w-full max-w-[430px] select-none opacity-85"
    >
      <ellipse
        cx="210"
        cy="330"
        rx="190"
        ry="302"
        stroke="url(#tianaGoldWire)"
        strokeWidth="1.2"
      />
      <ellipse
        cx="210"
        cy="334"
        rx="182"
        ry="290"
        stroke="url(#tianaGoldWire)"
        strokeWidth="0.65"
        strokeOpacity="0.6"
        transform="rotate(-2 210 334)"
      />
      <circle
        cx="386"
        cy="292"
        r="2.6"
        fill="#FAF0CA"
        stroke="#D7B360"
        strokeWidth="0.8"
      />
      <circle
        cx="394"
        cy="404"
        r="2"
        fill="#FAF0CA"
        stroke="#D7B360"
        strokeWidth="0.7"
      />
      <circle
        cx="30"
        cy="382"
        r="2.4"
        fill="#FAF0CA"
        stroke="#D7B360"
        strokeWidth="0.8"
      />
      <defs>
        <linearGradient
          id="tianaGoldWire"
          x1="0"
          y1="0"
          x2="420"
          y2="700"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#E5C277" stopOpacity="0.2" />
          <stop offset="0.35" stopColor="#F5DC9B" stopOpacity="0.92" />
          <stop offset="0.7" stopColor="#D7B360" stopOpacity="0.75" />
          <stop offset="1" stopColor="#E5C277" stopOpacity="0.18" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Tiara metálica fina en trazo de joyería.
 */
export function TianaTiaraLineCrest({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 140 48"
      fill="none"
      className={cn("mx-auto h-7 w-24 select-none", className)}
    >
      <defs>
        <linearGradient
          id="tiaraWireGrad"
          x1="0"
          y1="0"
          x2="140"
          y2="48"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#D7B360" />
          <stop offset="50%" stopColor="#FFF0B8" />
          <stop offset="100%" stopColor="#D7B360" />
        </linearGradient>
      </defs>
      <path
        d="M18,40 C48,37 92,37 122,40 M24,39 C30,27 42,24 46,35 C52,18 62,14 70,8 C78,14 88,18 94,35 C98,24 110,27 116,39"
        stroke="url(#tiaraWireGrad)"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M52,36 C59,28 81,28 88,36"
        stroke="url(#tiaraWireGrad)"
        strokeWidth="0.9"
      />
      <circle cx="70" cy="7" r="2.1" fill="#FFF3C4" />
      <circle cx="48" cy="18" r="1.4" fill="#F5DC9B" />
      <circle cx="92" cy="18" r="1.4" fill="#F5DC9B" />
      <circle
        cx="70"
        cy="23"
        r="2"
        fill="#467E36"
        stroke="#FFF0B8"
        strokeWidth="0.7"
      />
    </svg>
  );
}

/**
 * Divisor editorial en oro antiguo con pequeña flor de loto estilizada.
 */
export function TianaDivider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "mx-auto flex max-w-[240px] items-center justify-center gap-3",
        className,
      )}
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#E5C277]/75" />
      <svg
        viewBox="0 0 34 22"
        fill="none"
        className="h-4 w-7 shrink-0 text-[#F5DC9B]"
      >
        <path
          d="M17,19 C11,18 5,13 6,7 C10,8 14,12 17,19 Z M17,19 C23,18 29,13 28,7 C24,8 20,12 17,19 Z M17,19 C13,15 13,7 17,2 C21,7 21,15 17,19 Z"
          fill="currentColor"
          fillOpacity="0.9"
        />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#E5C277]/75" />
    </div>
  );
}

/**
 * Emblema circular en vidrio esmeralda oscuro y oro champagne.
 */
export function TianaGoldCrest({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex max-w-xs items-center justify-center gap-3.5">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#E5C277]/70" />
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#E5C277]/75 bg-[#0D1810]/85 text-[#F5DC9B] shadow-[0_8px_22px_-6px_rgba(4,8,5,0.8)] backdrop-blur-sm">
        {children}
      </span>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#E5C277]/70" />
    </div>
  );
}

/**
 * Destellos dorados suaves en suspensión en múltiples profundidades.
 */
export function BayouFireflyField({ animated = true }: { animated?: boolean }) {
  const motes = [
    { top: "8%", left: "12%", size: 5, blur: false, delay: 0 },
    { top: "17%", left: "84%", size: 7, blur: true, delay: 0.7 },
    { top: "34%", left: "8%", size: 4, blur: false, delay: 1.3 },
    { top: "48%", left: "90%", size: 6, blur: true, delay: 0.4 },
    { top: "68%", left: "10%", size: 6, blur: false, delay: 1.1 },
    { top: "81%", left: "86%", size: 5, blur: true, delay: 1.6 },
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
                  opacity: [0.25, 0.9, 0.3],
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
            "absolute rounded-full bg-[#FFF2BA] shadow-[0_0_12px_3px_rgba(246,212,110,0.65)]",
            m.blur && "blur-[1px]",
          )}
        />
      ))}
    </div>
  );
}

/**
 * Ilustración lineal minimalista de etiqueta formal en oro champagne.
 */
export function TianaDressCodeLines() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 116 68"
      fill="none"
      className="h-12 w-auto select-none text-[#E5C277]"
    >
      <path
        d="M17 16 L27 12 L32 20 L37 12 L47 16 L50 36 L43 38 L41 28 L41 60 L23 60 L23 28 L21 38 L14 36 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
        fill="#0D1810"
        fillOpacity="0.6"
      />
      <path d="M27 12 L32 27 L37 12" stroke="currentColor" strokeWidth="1" />
      <path
        d="M78 14 L82 26 L90 26 L94 14 L90 31 C102 41 106 53 108 61 L64 61 C66 53 70 41 82 31 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
        fill="#162A1B"
        fillOpacity="0.7"
      />
      <path d="M81 31 L91 31" stroke="#FAF0CA" strokeWidth="1" />
    </svg>
  );
}
