"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Componentes visuales fotorrealistas en 2× HD para Encanto del Bayou · Tiana.
 * Cada pieza se anima de manera independiente al hacer scroll (TianaRevealItem).
 */

interface RevealItemProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "scale";
  reduced?: boolean;
  className?: string;
}

/** Transición individual escalonada al entrar en viewport. */
export function TianaRevealItem({
  children,
  delay = 0,
  direction = "up",
  reduced = false,
  className,
}: RevealItemProps) {
  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const initial =
    direction === "left"
      ? { opacity: 0, x: -24, scale: 0.98 }
      : direction === "right"
        ? { opacity: 0, x: 24, scale: 0.98 }
        : direction === "down"
          ? { opacity: 0, y: -18, scale: 0.98 }
          : direction === "scale"
            ? { opacity: 0, scale: 0.9 }
            : { opacity: 0, y: 22, scale: 0.98 };

  return (
    <motion.div
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: 0.62,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Corona real 3D dorada con pedrería y filigrana barroca. */
export function TianaRoyalTiara({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative mx-auto aspect-[2/1] w-32 select-none @[560px]:w-40",
        className,
      )}
    >
      <Image
        src="/images/tiana/royal-tiara-real.png"
        alt=""
        fill
        sizes="180px"
        className="object-contain drop-shadow-[0_12px_22px_rgba(0,0,0,0.85)]"
      />
    </div>
  );
}

/** Divisor metálico 3D real en oro (flor de lis barroca o loto minimal). */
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
        "pointer-events-none relative mx-auto aspect-[2.8/1] w-44 select-none @[560px]:w-52",
        className,
      )}
    >
      <Image
        src="/images/tiana/gold-fleur-real.png"
        alt=""
        fill
        sizes="220px"
        className="object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.75)]"
      />
    </div>
  ) : (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative mx-auto aspect-[6.6/1] w-48 select-none @[560px]:w-56",
        className,
      )}
    >
      <Image
        src="/images/tiana/gold-lotus-div-real.png"
        alt=""
        fill
        sizes="230px"
        className="object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.75)]"
      />
    </div>
  );
}

/** Retrato protagonista dentro de marco barroco victoriano dorado real y halo difuminado. */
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
        "relative mx-auto aspect-[0.86/1] w-[82%] max-w-[310px] @[560px]:max-w-[356px]",
        className,
      )}
    >
      {/* Aura luminosa champagne detrás del marco */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full bg-radial from-[#E8C56E]/30 via-[#183D30]/35 to-transparent blur-2xl"
      />

      {/* Fotografía recortada en óvalo con bordes suavemente difuminados */}
      <div className="absolute inset-x-[15.5%] top-[15.5%] bottom-[15.5%] overflow-hidden rounded-[50%] bg-[#071912] shadow-[0_26px_65px_-16px_rgba(0,0,0,0.94)]">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 680px) 72vw, 290px"
          className="object-cover object-top"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[50%] shadow-[inset_0_0_26px_8px_rgba(6,22,16,0.62)]"
        />
      </div>

      {/* Marco ovalado barroco dorado fotorrealista superpuesto */}
      <Image
        src="/images/tiana/victorian-frame-real.png"
        alt=""
        fill
        priority={priority}
        sizes="(max-width: 680px) 84vw, 360px"
        className="pointer-events-none relative z-10 object-contain drop-shadow-[0_18px_34px_rgba(0,0,0,0.88)]"
      />
    </div>
  );
}

export function TianaMagnolia({
  variant = "hero",
  flipX = false,
  className,
}: {
  variant?: "hero" | "sym";
  flipX?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative aspect-[1.35/1] w-32 select-none @[560px]:w-40",
        flipX && "-scale-x-100",
        className,
      )}
    >
      <Image
        src={
          variant === "sym"
            ? "/images/tiana/magnolia-sym-real.png"
            : "/images/tiana/magnolia-hero-real.png"
        }
        alt=""
        fill
        sizes="190px"
        className="object-contain drop-shadow-[0_16px_28px_rgba(0,0,0,0.88)]"
      />
    </div>
  );
}

export function TianaWhiteLily({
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
        "pointer-events-none relative aspect-[0.9/1] w-28 select-none @[560px]:w-36",
        flipX && "-scale-x-100",
        className,
      )}
    >
      <Image
        src="/images/tiana/white-lily-branch.png"
        alt=""
        fill
        sizes="170px"
        className="object-contain drop-shadow-[0_16px_28px_rgba(0,0,0,0.88)]"
      />
    </div>
  );
}

export function TianaPinkLotus({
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
        "pointer-events-none relative aspect-[1.25/1] w-32 select-none @[560px]:w-40",
        flipX && "-scale-x-100",
        className,
      )}
    >
      <Image
        src="/images/tiana/pink-lotus-real.png"
        alt=""
        fill
        sizes="190px"
        className="object-contain drop-shadow-[0_16px_28px_rgba(0,0,0,0.88)]"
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
        className="object-contain drop-shadow-[0_16px_28px_rgba(0,0,0,0.88)]"
      />
    </div>
  );
}

export function TianaIvoryLotusPad({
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
        "pointer-events-none relative aspect-[1.25/1] w-32 select-none @[560px]:w-40",
        flipX && "-scale-x-100",
        className,
      )}
    >
      <Image
        src="/images/tiana/lotus-ivory-pad-real.png"
        alt=""
        fill
        sizes="190px"
        className="object-contain drop-shadow-[0_16px_28px_rgba(0,0,0,0.88)]"
      />
    </div>
  );
}

export function TianaCornerBouquet({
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
        "pointer-events-none relative aspect-[1.15/1] w-32 select-none @[560px]:w-40",
        flipX && "-scale-x-100",
        className,
      )}
    >
      <Image
        src="/images/tiana/corner-lotus-magnolia.png"
        alt=""
        fill
        sizes="190px"
        className="object-contain drop-shadow-[0_16px_28px_rgba(0,0,0,0.88)]"
      />
    </div>
  );
}

export function TianaJasmineVine({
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
        "pointer-events-none relative aspect-[0.33/1] w-14 select-none @[560px]:w-20",
        flipX && "-scale-x-100",
        className,
      )}
    >
      <Image
        src="/images/tiana/jasmine-vine-real.png"
        alt=""
        fill
        sizes="100px"
        className="object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.85)]"
      />
    </div>
  );
}

export function TianaHangingLantern({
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
        "pointer-events-none relative aspect-[0.44/1] w-16 select-none @[560px]:w-22",
        flipX && "-scale-x-100",
        className,
      )}
    >
      <Image
        src="/images/tiana/hanging-lantern-real.png"
        alt=""
        fill
        sizes="110px"
        className="object-contain drop-shadow-[0_14px_28px_rgba(232,197,110,0.35)]"
      />
    </div>
  );
}

export function TianaTallVineLantern({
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
        "pointer-events-none relative aspect-[0.43/1] w-20 select-none @[560px]:w-26",
        flipX && "-scale-x-100",
        className,
      )}
    >
      <Image
        src="/images/tiana/tall-vine-lantern.png"
        alt=""
        fill
        sizes="120px"
        className="object-contain drop-shadow-[0_16px_28px_rgba(0,0,0,0.88)]"
      />
    </div>
  );
}

export function TianaSilkBow({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative mx-auto aspect-[1.35/1] w-28 select-none @[560px]:w-36",
        className,
      )}
    >
      <Image
        src="/images/tiana/silk-bow-real.png"
        alt=""
        fill
        sizes="160px"
        className="object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.88)]"
      />
    </div>
  );
}

export function TianaRoyalCarriage({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative mx-auto aspect-[1.68/1] w-44 select-none @[560px]:w-56",
        className,
      )}
    >
      <Image
        src="/images/tiana/royal-carriage-real.png"
        alt=""
        fill
        sizes="240px"
        className="object-contain drop-shadow-[0_16px_28px_rgba(0,0,0,0.88)]"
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
        "pointer-events-none relative aspect-[0.95/1] w-24 select-none @[560px]:w-30",
        flipX && "-scale-x-100",
        className,
      )}
    >
      <Image
        src="/images/tiana/bronze-frog-real.png"
        alt=""
        fill
        sizes="140px"
        className="object-contain drop-shadow-[0_16px_28px_rgba(0,0,0,0.9)]"
      />
    </div>
  );
}

export function TianaCoutureGown({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative mx-auto aspect-square w-36 select-none @[560px]:w-44",
        className,
      )}
    >
      <Image
        src="/images/tiana/couture-emerald-gown.png"
        alt=""
        fill
        sizes="200px"
        className="object-contain drop-shadow-[0_18px_30px_rgba(0,0,0,0.9)]"
      />
    </div>
  );
}

export function TianaWillowCanopy({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative h-32 w-full select-none @[560px]:h-44",
        className,
      )}
    >
      <Image
        src="/images/tiana/willow-canopy.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-top opacity-88"
      />
    </div>
  );
}

/**
 * Medallón circular dorado real para los nombres de Padres.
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

/** Emblema circular en vidrio esmeralda oscuro (#0A2118) y aro oro 24K. */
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

/** Destellos champagne y oro cálido suaves en suspensión. */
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
