"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Flor de loto (nenúfar) luminosa en marfil rosado y centro dorado sobre hoja esmeralda nocturna.
 */
export function BloomingLotusLily({
  size = 64,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 88"
      fill="none"
      style={{ width: size, height: Math.round((size * 88) / 120) }}
      className={cn(
        "pointer-events-none select-none drop-shadow-[0_8px_18px_rgba(6,10,7,0.72)]",
        className,
      )}
    >
      <defs>
        <radialGradient id="lilyPadNight" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#3B542D" />
          <stop offset="68%" stopColor="#1D2E18" />
          <stop offset="100%" stopColor="#0E190C" />
        </radialGradient>
        <linearGradient id="lotusBlushOuter" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF8F3" />
          <stop offset="55%" stopColor="#F8DFD6" />
          <stop offset="100%" stopColor="#CE9F94" />
        </linearGradient>
        <linearGradient id="lotusBlushInner" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#FBEBE2" />
          <stop offset="100%" stopColor="#DFAF9E" />
        </linearGradient>
        <radialGradient id="lotusCoreGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF9D6" />
          <stop offset="60%" stopColor="#F2C86B" />
          <stop offset="100%" stopColor="#E5C277" stopOpacity="0" />
        </radialGradient>
      </defs>

      <path
        d="M12,68 C10,55 34,47 60,49 L60,64 L72,49 C96,50 112,58 108,69 C103,80 78,84 58,84 C32,84 14,77 12,68 Z"
        fill="url(#lilyPadNight)"
        stroke="#88A46B"
        strokeOpacity="0.4"
        strokeWidth="1.2"
      />
      <path
        d="M60,64 L26,65 M60,64 L92,66 M60,64 L54,80"
        stroke="#8AA66E"
        strokeOpacity="0.32"
        strokeWidth="0.9"
      />

      <path
        d="M60,56 C38,52 22,38 26,22 C40,24 54,36 60,56 Z"
        fill="url(#lotusBlushOuter)"
        stroke="#D8B372"
        strokeOpacity="0.65"
        strokeWidth="0.7"
      />
      <path
        d="M60,56 C82,52 98,38 94,22 C80,24 66,36 60,56 Z"
        fill="url(#lotusBlushOuter)"
        stroke="#D8B372"
        strokeOpacity="0.65"
        strokeWidth="0.7"
      />
      <path
        d="M60,59 C43,58 32,44 38,26 C49,30 58,42 60,59 Z"
        fill="url(#lotusBlushInner)"
        stroke="#E5C277"
        strokeOpacity="0.75"
        strokeWidth="0.7"
      />
      <path
        d="M60,59 C77,58 88,44 82,26 C71,30 62,42 60,59 Z"
        fill="url(#lotusBlushInner)"
        stroke="#E5C277"
        strokeOpacity="0.75"
        strokeWidth="0.7"
      />
      <path
        d="M60,60 C47,54 47,30 60,14 C73,30 73,54 60,60 Z"
        fill="url(#lotusBlushInner)"
        stroke="#E5C277"
        strokeWidth="0.8"
      />
      <circle cx="60" cy="40" r="11" fill="url(#lotusCoreGlow)" />
      <circle cx="60" cy="40" r="4" fill="#FFEAA3" />
    </svg>
  );
}

/**
 * Sapito real color esmeralda con corona dorada posado sobre hoja de nenúfar.
 */
export function CrownedFrogPrince({
  size = 78,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 130 120"
      fill="none"
      style={{ width: size, height: Math.round((size * 120) / 130) }}
      className={cn(
        "pointer-events-none select-none drop-shadow-[0_12px_22px_rgba(5,9,6,0.78)]",
        className,
      )}
    >
      <defs>
        <radialGradient id="frogBodyNight" cx="42%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#8DB652" />
          <stop offset="55%" stopColor="#4F742A" />
          <stop offset="100%" stopColor="#263D14" />
        </radialGradient>
        <linearGradient id="frogBellyNight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EDE8C4" />
          <stop offset="100%" stopColor="#A6BA6D" />
        </linearGradient>
        <linearGradient id="goldCrownNight" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF2BF" />
          <stop offset="48%" stopColor="#E5C277" />
          <stop offset="100%" stopColor="#9D7526" />
        </linearGradient>
      </defs>

      <ellipse
        cx="65"
        cy="96"
        rx="52"
        ry="15"
        fill="#24381A"
        stroke="#8EA86B"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      <path
        d="M65,98 C40,94 26,82 28,68 C42,70 55,81 65,98 Z"
        fill="#F8DFD6"
        stroke="#D8B372"
        strokeWidth="0.7"
      />
      <path
        d="M65,98 C90,94 104,82 102,68 C88,70 75,81 65,98 Z"
        fill="#F8DFD6"
        stroke="#D8B372"
        strokeWidth="0.7"
      />

      <ellipse cx="44" cy="79" rx="13" ry="8" fill="url(#frogBodyNight)" />
      <ellipse cx="86" cy="79" rx="13" ry="8" fill="url(#frogBodyNight)" />
      <ellipse cx="65" cy="68" rx="22" ry="18" fill="url(#frogBodyNight)" />
      <ellipse cx="65" cy="72" rx="14" ry="12" fill="url(#frogBellyNight)" />
      <path
        d="M51,64 C47,73 48,83 54,84"
        stroke="#36511B"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M79,64 C83,73 82,83 76,84"
        stroke="#36511B"
        strokeWidth="5.5"
        strokeLinecap="round"
      />

      <ellipse cx="65" cy="49" rx="20" ry="13" fill="url(#frogBodyNight)" />
      <circle cx="53" cy="39" r="7.5" fill="url(#frogBodyNight)" />
      <circle cx="77" cy="39" r="7.5" fill="url(#frogBodyNight)" />
      <circle cx="53" cy="39" r="4.6" fill="#F4D372" />
      <circle cx="77" cy="39" r="4.6" fill="#F4D372" />
      <ellipse cx="53" cy="39" rx="2.4" ry="3.2" fill="#121A0B" />
      <ellipse cx="77" cy="39" rx="2.4" ry="3.2" fill="#121A0B" />
      <circle cx="51.8" cy="37.6" r="1.2" fill="#FFFFFF" />
      <circle cx="75.8" cy="37.6" r="1.2" fill="#FFFFFF" />
      <circle cx="48" cy="51" r="2.8" fill="#E6A192" opacity="0.4" />
      <circle cx="82" cy="51" r="2.8" fill="#E6A192" opacity="0.4" />
      <path
        d="M54,53 Q65,59 76,53"
        stroke="#1C2C0C"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />

      <path
        d="M54,32 L52,19 L59,25 L65,15 L71,25 L78,19 L76,32 Z"
        fill="url(#goldCrownNight)"
        stroke="#6B4D12"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      <circle cx="52" cy="18" r="1.8" fill="#FFF3B8" />
      <circle cx="65" cy="14" r="2.2" fill="#FFF3B8" />
      <circle cx="78" cy="18" r="1.8" fill="#FFF3B8" />
      <circle cx="65" cy="27" r="1.9" fill="#3C6E2E" />
    </svg>
  );
}

/**
 * Silueta luminosa de castillo real con ventanales dorados y reflejo sobre el agua.
 */
export function EnchantedCastleSilhouette({
  className,
}: {
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 260 190"
      fill="none"
      className={cn("pointer-events-none select-none", className)}
    >
      <defs>
        <linearGradient id="castleBodyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B2A21" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#0C140F" stopOpacity="0.98" />
        </linearGradient>
        <radialGradient id="castleAura" cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#F6DC93" stopOpacity="0.34" />
          <stop offset="65%" stopColor="#C99F45" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#09100B" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="130" cy="86" r="88" fill="url(#castleAura)" />

      {/* Torres y agujas del castillo */}
      <path
        d="M36,162 L36,112 L50,92 L64,112 L64,126 L82,126 L82,84 L96,58 L110,84 L110,112 L118,112 L118,54 L130,18 L142,54 L142,112 L150,112 L150,84 L164,58 L178,84 L178,126 L196,126 L196,112 L210,92 L224,112 L224,162 Z"
        fill="url(#castleBodyGrad)"
        stroke="#D9B668"
        strokeOpacity="0.42"
        strokeWidth="1"
      />
      {/* Aguja principal y banderines dorados */}
      <line
        x1="130"
        y1="8"
        x2="130"
        y2="20"
        stroke="#F6DC93"
        strokeWidth="1.2"
      />
      <circle cx="130" cy="8" r="2" fill="#FFF3C2" />

      {/* Ventanas iluminadas en oro cálido */}
      <rect
        x="126"
        y="64"
        width="8"
        height="14"
        rx="4"
        fill="#FBE397"
        opacity="0.88"
      />
      <rect
        x="125"
        y="92"
        width="10"
        height="18"
        rx="5"
        fill="#F4CE74"
        opacity="0.82"
      />
      <rect
        x="92"
        y="96"
        width="7"
        height="12"
        rx="3.5"
        fill="#FBE397"
        opacity="0.78"
      />
      <rect
        x="161"
        y="96"
        width="7"
        height="12"
        rx="3.5"
        fill="#FBE397"
        opacity="0.78"
      />
      <rect
        x="47"
        y="122"
        width="6"
        height="11"
        rx="3"
        fill="#F4CE74"
        opacity="0.72"
      />
      <rect
        x="207"
        y="122"
        width="6"
        height="11"
        rx="3"
        fill="#F4CE74"
        opacity="0.72"
      />
      <rect
        x="122"
        y="136"
        width="16"
        height="26"
        rx="8"
        fill="#F8D882"
        opacity="0.55"
      />

      {/* Reflejos dorados sobre el lago */}
      <ellipse cx="130" cy="170" rx="70" ry="3" fill="#F4CE74" opacity="0.22" />
      <ellipse cx="130" cy="177" rx="48" ry="2" fill="#FBE397" opacity="0.16" />
      <ellipse
        cx="130"
        cy="183"
        rx="28"
        ry="1.5"
        fill="#FFF2BF"
        opacity="0.12"
      />
    </svg>
  );
}

/**
 * Medallón circular ornamental dorado con silueta clásica (para Padres).
 */
export function ParentCameoMedallion({
  variant,
}: {
  variant: "mother" | "father";
}) {
  return (
    <div className="relative mx-auto flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
      <svg viewBox="0 0 120 120" fill="none" className="h-full w-full">
        <defs>
          <linearGradient
            id="cameoRing"
            x1="0"
            y1="0"
            x2="120"
            y2="120"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#F6E09B" />
            <stop offset="50%" stopColor="#C89F48" />
            <stop offset="100%" stopColor="#F5DC94" />
          </linearGradient>
        </defs>
        <circle
          cx="60"
          cy="60"
          r="54"
          fill="#0B140D"
          fillOpacity="0.65"
          stroke="url(#cameoRing)"
          strokeWidth="2"
        />
        <circle
          cx="60"
          cy="60"
          r="47"
          stroke="url(#cameoRing)"
          strokeOpacity="0.65"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <circle cx="60" cy="6" r="2.6" fill="#F6E09B" />
        <circle cx="60" cy="114" r="2.6" fill="#F6E09B" />
        <circle cx="6" cy="60" r="2.6" fill="#F6E09B" />
        <circle cx="114" cy="60" r="2.6" fill="#F6E09B" />

        {variant === "mother" ? (
          <path
            d="M42,96 C43,82 48,76 53,73 C51,67 48,61 48,52 C48,39 55,32 63,32 C72,32 76,39 75,49 C74,56 79,59 79,61 C79,63 75,64 74,66 C74,71 71,74 68,75 C72,79 77,85 78,96 Z"
            fill="url(#cameoRing)"
            fillOpacity="0.92"
          />
        ) : (
          <path
            d="M38,96 C39,81 46,75 53,72 C53,67 51,63 51,55 C51,42 56,34 65,34 C73,34 77,41 76,49 C76,54 79,57 79,59 C79,61 76,62 75,65 C75,70 72,73 69,74 C74,78 80,84 82,96 Z"
            fill="url(#cameoRing)"
            fillOpacity="0.92"
          />
        )}
      </svg>
    </div>
  );
}

/**
 * Emblema pequeño de flor de loto + líneas doradas arriba de los títulos.
 */
export function LotusOrnamentHeader({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "mx-auto flex max-w-[240px] items-center justify-center gap-3",
        className,
      )}
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#E5C277]/80" />
      <svg
        viewBox="0 0 34 22"
        fill="none"
        className="h-5 w-8 shrink-0 text-[#E5C277]"
      >
        <path
          d="M17,19 C11,18 5,13 6,7 C10,8 14,12 17,19 Z M17,19 C23,18 29,13 28,7 C24,8 20,12 17,19 Z M17,19 C13,15 13,7 17,2 C21,7 21,15 17,19 Z"
          fill="currentColor"
        />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#E5C277]/80" />
    </div>
  );
}

/**
 * Corona real de Tiana con gemas esmeralda en oro champagne.
 */
export function PrincessTiaraSvg({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 72"
      fill="none"
      className={cn(
        "mx-auto h-10 w-24 select-none drop-shadow-[0_4px_14px_rgba(229,194,119,0.5)]",
        className,
      )}
    >
      <defs>
        <linearGradient
          id="tiaraRoyalGold"
          x1="0"
          y1="0"
          x2="180"
          y2="72"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FAF0BE" />
          <stop offset="50%" stopColor="#D7B360" />
          <stop offset="100%" stopColor="#FAF0BE" />
        </linearGradient>
      </defs>
      <path
        d="M20,60 C46,56 134,56 160,60 L150,42 C136,48 126,34 122,22 C112,35 102,38 90,10 C78,38 68,35 58,22 C54,34 44,48 30,42 Z"
        fill="url(#tiaraRoyalGold)"
        stroke="#82601C"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle
        cx="90"
        cy="34"
        r="5"
        fill="#2E6434"
        stroke="#FFF4C4"
        strokeWidth="1.2"
      />
      <circle
        cx="64"
        cy="41"
        r="3.4"
        fill="#3D783D"
        stroke="#FFF4C4"
        strokeWidth="1"
      />
      <circle
        cx="116"
        cy="41"
        r="3.4"
        fill="#3D783D"
        stroke="#FFF4C4"
        strokeWidth="1"
      />
      <circle cx="90" cy="9" r="3" fill="#FFF9DA" />
      <circle cx="58" cy="21" r="2.2" fill="#FFF9DA" />
      <circle cx="122" cy="21" r="2.2" fill="#FFF9DA" />
    </svg>
  );
}

/**
 * Ramas colgantes de sauce y nenúfares en las esquinas superiores/inferiores.
 */
export function LotusCornerGarland({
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
        "pointer-events-none relative h-36 w-32 select-none opacity-85 @[560px]:h-44 @[560px]:w-40",
        transformClass,
        className,
      )}
    >
      <svg viewBox="0 0 180 180" fill="none" className="h-full w-full">
        <defs>
          <linearGradient
            id="bayouNightVine"
            x1="0"
            y1="0"
            x2="160"
            y2="160"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#E5C277" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#4F6B41" stopOpacity="0.18" />
          </linearGradient>
        </defs>
        <path
          d="M6,10 C50,12 96,36 130,86 M12,48 C46,56 76,84 86,136 M24,4 C66,8 110,18 158,36"
          stroke="url(#bayouNightVine)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="128" cy="84" r="3" fill="#FFF3B8" opacity="0.85" />
        <circle cx="88" cy="134" r="2.5" fill="#FFF3B8" opacity="0.7" />
        <circle cx="154" cy="36" r="2.2" fill="#FFF3B8" opacity="0.7" />
      </svg>
      <div className="absolute top-1 left-1">
        <BloomingLotusLily size={68} />
      </div>
    </div>
  );
}

/**
 * Luciérnagas doradas flotando suavemente en el bayou nocturno.
 */
export function BayouFireflyField({ animated = true }: { animated?: boolean }) {
  const fireflies = [
    { top: "9%", left: "12%", size: 6, delay: 0 },
    { top: "17%", left: "84%", size: 8, delay: 0.7 },
    { top: "33%", left: "9%", size: 5, delay: 1.3 },
    { top: "46%", left: "89%", size: 7, delay: 0.4 },
    { top: "67%", left: "11%", size: 8, delay: 1.1 },
    { top: "79%", left: "86%", size: 6, delay: 1.6 },
    { top: "90%", left: "22%", size: 5, delay: 0.9 },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {fireflies.map((f, idx) => (
        <motion.span
          key={idx}
          style={{ top: f.top, left: f.left, width: f.size, height: f.size }}
          animate={
            animated
              ? {
                  opacity: [0.35, 1, 0.4],
                  y: [0, -8, 0],
                  scale: [0.9, 1.3, 0.9],
                }
              : undefined
          }
          transition={{
            duration: 3.4,
            delay: f.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute rounded-full bg-[#FFF2B2] shadow-[0_0_14px_4px_rgba(246,212,110,0.75)]"
        />
      ))}
    </div>
  );
}

/**
 * Divisor dorado elegante con flor de loto central.
 */
export function TianaDivider({ className }: { className?: string }) {
  return <LotusOrnamentHeader className={className} />;
}

/**
 * Emblema circular en dorado antiguo y obsidiana esmeralda.
 */
export function TianaGoldCrest({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex max-w-xs items-center justify-center gap-3.5">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#E5C277]/75" />
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#E5C277]/80 bg-[#0D1810]/85 text-[#E5C277] shadow-[0_8px_22px_-6px_rgba(5,9,6,0.75)] backdrop-blur-sm">
        {children}
      </span>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#E5C277]/75" />
    </div>
  );
}

/**
 * Farol vintage con luz cálida de bayou para detalles de fecha y ubicación.
 */
export function GlowingLanternAccent({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 80 110"
      fill="none"
      className={cn("pointer-events-none select-none", className)}
    >
      <defs>
        <radialGradient id="lanternGlow" cx="50%" cy="56%" r="50%">
          <stop offset="0%" stopColor="#FFF0A8" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#E5AD44" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#09100B" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="40" cy="60" r="38" fill="url(#lanternGlow)" />
      <path d="M32,20 C32,12 48,12 48,20" stroke="#D7B360" strokeWidth="2" />
      <polygon
        points="24,30 56,30 48,20 32,20"
        fill="#2A2315"
        stroke="#D7B360"
        strokeWidth="1.2"
      />
      <rect
        x="26"
        y="30"
        width="28"
        height="44"
        rx="2"
        fill="#FFF3BA"
        fillOpacity="0.24"
        stroke="#D7B360"
        strokeWidth="1.4"
      />
      <line x1="40" y1="30" x2="40" y2="74" stroke="#D7B360" strokeWidth="1" />
      <ellipse cx="40" cy="54" rx="5" ry="9" fill="#FFF9D6" />
      <rect
        x="22"
        y="74"
        width="36"
        height="8"
        rx="2"
        fill="#231D12"
        stroke="#D7B360"
        strokeWidth="1.2"
      />
    </svg>
  );
}

/**
 * Ilustración de etiqueta formal (esmoquin + vestido princesa esmeralda nocturno).
 */
export function TianaDressCodeIllustration() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 118 76"
      fill="none"
      className="h-14 w-auto select-none text-[#EFE3C8]"
    >
      <path
        d="M17 18 L27 14 L32 22 L37 14 L47 18 L51 39 L44 41 L42 30 L42 66 L22 66 L22 30 L20 41 L13 39 Z"
        fill="#0D160F"
        stroke="#E5C277"
        strokeWidth="1.2"
      />
      <path d="M27 14 L32 30 L37 14 Z" fill="#F5EFE2" />
      <circle cx="32" cy="21" r="1.4" fill="#E5C277" />
      <path
        d="M78 16 L82 28 L90 28 L94 16 L90 34 C103 45 107 58 109 67 L63 67 C65 58 69 45 82 34 Z"
        fill="#243F28"
        stroke="#E5C277"
        strokeWidth="1.2"
      />
      <path
        d="M81 35 L91 35"
        stroke="#FAF0CA"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
