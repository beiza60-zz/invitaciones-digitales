"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Paleta oficial Realeza Nocturna · Tiana:
 * - Verde bosque: #183D30
 * - Esmeralda:    #245B43
 * - Champagne:    #C5A46D
 * - Marfil:       #F5F0E5
 * - Rosa loto:    #D9B5A9
 *
 * Recursos individuales reales extraídos sin personajes caricaturescos ni mezcla de rosas.
 */

export function TianaMagnoliaBlossom({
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
        "pointer-events-none relative aspect-[1.35/1] w-36 select-none @[560px]:w-44",
        flipX && "-scale-x-100",
        className,
      )}
    >
      <Image
        src="/images/tiana/magnolia-top.png"
        alt=""
        fill
        sizes="210px"
        className="object-contain drop-shadow-[0_14px_26px_rgba(8,22,17,0.72)]"
      />
    </div>
  );
}

export function TianaMagnoliaSpray({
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
        "pointer-events-none relative aspect-[1.9/1] w-44 select-none @[560px]:w-56",
        flipX && "-scale-x-100",
        className,
      )}
    >
      <Image
        src="/images/tiana/magnolia-spray.png"
        alt=""
        fill
        sizes="260px"
        className="object-contain drop-shadow-[0_14px_26px_rgba(8,22,17,0.72)]"
      />
    </div>
  );
}

export function TianaLotusSingle({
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
        "pointer-events-none relative aspect-[1.85/1] w-32 select-none @[560px]:w-40",
        flipX && "-scale-x-100",
        className,
      )}
    >
      <Image
        src="/images/tiana/lotus-single.png"
        alt=""
        fill
        sizes="190px"
        className="object-contain drop-shadow-[0_12px_22px_rgba(8,22,17,0.75)]"
      />
    </div>
  );
}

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
        className="object-contain drop-shadow-[0_14px_26px_rgba(8,22,17,0.75)]"
      />
    </div>
  );
}

export function TianaLilypads({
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
        "pointer-events-none relative aspect-[1.4/1] w-28 select-none @[560px]:w-36",
        flipX && "-scale-x-100",
        className,
      )}
    >
      <Image
        src="/images/tiana/lilypads-pair.png"
        alt=""
        fill
        sizes="160px"
        className="object-contain opacity-90 drop-shadow-[0_10px_20px_rgba(8,22,17,0.7)]"
      />
    </div>
  );
}

export function TianaGoldLanterns({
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
        "pointer-events-none relative aspect-[0.72/1] w-28 select-none @[560px]:w-36",
        flipX && "-scale-x-100",
        className,
      )}
    >
      <Image
        src="/images/tiana/gold-lanterns.png"
        alt=""
        fill
        sizes="170px"
        className="object-contain drop-shadow-[0_16px_28px_rgba(8,22,17,0.75)]"
      />
    </div>
  );
}

export function TianaRoyalTiara({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative mx-auto aspect-[1.68/1] w-24 select-none @[560px]:w-28",
        className,
      )}
    >
      <Image
        src="/images/tiana/royal-tiara.png"
        alt=""
        fill
        sizes="130px"
        className="object-contain drop-shadow-[0_10px_20px_rgba(8,22,17,0.72)]"
      />
    </div>
  );
}

export function TianaBronzeFrog({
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
        "pointer-events-none relative aspect-[0.94/1] w-24 select-none @[560px]:w-30",
        flipX && "-scale-x-100",
        className,
      )}
    >
      <Image
        src="/images/tiana/bronze-frog-crown.png"
        alt=""
        fill
        sizes="140px"
        className="object-contain drop-shadow-[0_14px_24px_rgba(8,22,17,0.78)]"
      />
    </div>
  );
}

export function TianaGoldenCarriage({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative mx-auto aspect-[1.22/1] w-32 select-none @[560px]:w-40",
        className,
      )}
    >
      <Image
        src="/images/tiana/golden-carriage.png"
        alt=""
        fill
        sizes="180px"
        className="object-contain drop-shadow-[0_14px_26px_rgba(8,22,17,0.78)]"
      />
    </div>
  );
}

/**
 * Retrato o escena envuelta en marco ornamental victoriano dorado con desvanecido suave en bordes.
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
        "relative mx-auto aspect-[0.78/1] w-[82%] max-w-[310px] @[560px]:max-w-[348px]",
        className,
      )}
    >
      {/* Halo esmeralda y champagne suave detrás del camafeo victoriano */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full bg-radial from-[#C5A46D]/28 via-[#245B43]/35 to-transparent blur-2xl"
      />

      {/* Fotografía en recorte ovalado con difuminado translúcido hacia los bordes */}
      <div className="absolute inset-x-[13.5%] top-[16.5%] bottom-[13%] overflow-hidden rounded-[50%] bg-[#183D30] shadow-[0_26px_60px_-18px_rgba(6,20,15,0.9)] [mask-image:radial-gradient(ellipse_96%_96%_at_50%_48%,black_70%,rgba(0,0,0,0.45)_88%,transparent_100%)]">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 680px) 74vw, 290px"
          className="object-cover object-top"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[50%] shadow-[inset_0_0_26px_rgba(24,61,48,0.58)]"
        />
      </div>

      {/* Marco metálico victoriano auténtico superpuesto */}
      <Image
        src="/images/tiana/victorian-oval-frame.png"
        alt=""
        fill
        priority={priority}
        sizes="(max-width: 680px) 84vw, 350px"
        className="pointer-events-none relative z-10 object-contain drop-shadow-[0_18px_30px_rgba(8,22,17,0.8)]"
      />
    </div>
  );
}

/**
 * Medallón circular en esmeralda y oro champagne para los nombres de Padres.
 */
export function TianaMonogramMedallion({ initial }: { initial: string }) {
  return (
    <div className="relative mx-auto flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
      <svg
        viewBox="0 0 120 120"
        fill="none"
        className="h-full w-full drop-shadow-[0_10px_20px_rgba(8,22,17,0.65)]"
      >
        <defs>
          <linearGradient
            id="medallionChampagneRing"
            x1="0"
            y1="0"
            x2="120"
            y2="120"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#F5F0E5" />
            <stop offset="50%" stopColor="#C5A46D" />
            <stop offset="100%" stopColor="#F5F0E5" />
          </linearGradient>
        </defs>
        <circle
          cx="60"
          cy="60"
          r="53"
          fill="#245B43"
          fillOpacity="0.65"
          stroke="url(#medallionChampagneRing)"
          strokeWidth="1.7"
        />
        <circle
          cx="60"
          cy="60"
          r="46"
          stroke="url(#medallionChampagneRing)"
          strokeOpacity="0.65"
          strokeWidth="0.9"
          strokeDasharray="2.5 3"
        />
        <circle cx="60" cy="7" r="2.2" fill="#F5F0E5" />
        <circle cx="60" cy="113" r="2.2" fill="#F5F0E5" />
        <circle cx="7" cy="60" r="2.2" fill="#F5F0E5" />
        <circle cx="113" cy="60" r="2.2" fill="#F5F0E5" />
      </svg>
      <span className="absolute font-script text-4xl text-[#F5F0E5] drop-shadow-xs">
        {initial}
      </span>
    </div>
  );
}

/**
 * Divisor editorial metálico champagne real con flor de loto o flor de lis.
 */
export function TianaDivider({
  variant = "lotus",
  className,
}: {
  variant?: "lotus" | "fleur";
  className?: string;
}) {
  return variant === "fleur" ? (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative mx-auto aspect-[3.8/1] w-48 select-none @[560px]:w-56",
        className,
      )}
    >
      <Image
        src="/images/tiana/gold-fleur-crest.png"
        alt=""
        fill
        sizes="230px"
        className="object-contain drop-shadow-[0_6px_14px_rgba(8,22,17,0.65)]"
      />
    </div>
  ) : (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative mx-auto aspect-[5.8/1] w-48 select-none @[560px]:w-56",
        className,
      )}
    >
      <Image
        src="/images/tiana/gold-lotus-divider.png"
        alt=""
        fill
        sizes="230px"
        className="object-contain drop-shadow-[0_6px_14px_rgba(8,22,17,0.65)]"
      />
    </div>
  );
}

/**
 * Emblema circular translúcido en esmeralda (#245B43) y champagne (#C5A46D).
 */
export function TianaGoldCrest({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex max-w-xs items-center justify-center gap-3.5">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C5A46D]/80" />
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#C5A46D]/75 bg-[#245B43]/75 text-[#F5F0E5] shadow-[0_10px_24px_-6px_rgba(8,22,17,0.7)] backdrop-blur-sm">
        {children}
      </span>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C5A46D]/80" />
    </div>
  );
}

/**
 * Destellos champagne y marfil suaves en suspensión.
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
                  opacity: [0.28, 0.92, 0.32],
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
            "absolute rounded-full bg-[#F5F0E5] shadow-[0_0_12px_3px_rgba(197,164,109,0.75)]",
            m.blur && "blur-[1px]",
          )}
        />
      ))}
    </div>
  );
}

/**
 * Ilustración lineal minimalista de etiqueta formal en champagne (#C5A46D) y esmeralda (#245B43).
 */
export function TianaDressCodeLines() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 116 68"
      fill="none"
      className="h-12 w-auto select-none text-[#C5A46D]"
    >
      <path
        d="M17 16 L27 12 L32 20 L37 12 L47 16 L50 36 L43 38 L41 28 L41 60 L23 60 L23 28 L21 38 L14 36 Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
        fill="#183D30"
        fillOpacity="0.7"
      />
      <path d="M27 12 L32 27 L37 12" stroke="currentColor" strokeWidth="1" />
      <path
        d="M78 14 L82 26 L90 26 L94 14 L90 31 C102 41 106 53 108 61 L64 61 C66 53 70 41 82 31 Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
        fill="#245B43"
        fillOpacity="0.75"
      />
      <path d="M81 31 L91 31" stroke="#F5F0E5" strokeWidth="1" />
    </svg>
  );
}
