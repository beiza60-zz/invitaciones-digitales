"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButterflyProps {
  size?: number;
  variant?: "violet" | "rose" | "pearl" | "lilac";
  angle?: number;
  delay?: number;
  className?: string;
  flutter?: boolean;
}

const ASSET_MAP: Record<NonNullable<ButterflyProps["variant"]>, string> = {
  violet: "/images/butterfly/butterfly-lilac.png",
  lilac: "/images/butterfly/butterfly-lilac.png",
  pearl: "/images/butterfly/butterfly-luminous.png",
  rose: "/images/butterfly/butterfly-rose.png",
};

/**
 * Mariposa translúcida nacarada en tonos lavanda, perla y rosa luminoso,
 * con movimiento suave orgánico en diferentes tamaños y ángulos.
 */
export function RealisticButterfly({
  size = 54,
  variant = "violet",
  angle = 0,
  delay = 0,
  className,
  flutter = true,
}: ButterflyProps) {
  return (
    <motion.div
      aria-hidden="true"
      className={cn("pointer-events-none inline-flex select-none", className)}
      style={{ transform: `rotate(${angle}deg)` }}
      animate={
        flutter
          ? {
              y: [0, -5, 0, 4, 0],
              rotate: [angle - 3, angle + 3, angle - 2, angle + 3, angle - 3],
            }
          : undefined
      }
      transition={{
        duration: 5.4,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <motion.div
        animate={flutter ? { scaleX: [1, 0.76, 1] } : undefined}
        transition={{
          duration: 1.65,
          delay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{ width: size, height: size }}
        className="relative"
      >
        <Image
          src={ASSET_MAP[variant]}
          alt=""
          fill
          sizes={`${size}px`}
          className="object-contain drop-shadow-[0_6px_14px_rgba(104,55,123,0.22)]"
        />
      </motion.div>
    </motion.div>
  );
}

/**
 * Vuelo de dispersión con mariposas luminosas al abrir la invitación.
 */
export function ButterflyOpeningBurst() {
  const flights = [
    { x: -130, y: -175, size: 68, variant: "lilac" as const, angle: -18, delay: 0 },
    { x: 140, y: -155, size: 60, variant: "pearl" as const, angle: 16, delay: 0.06 },
    { x: -95, y: -245, size: 48, variant: "lilac" as const, angle: -10, delay: 0.12 },
    { x: 110, y: -235, size: 56, variant: "pearl" as const, angle: 22, delay: 0.1 },
    { x: 0, y: -265, size: 64, variant: "lilac" as const, angle: 4, delay: 0.04 },
    { x: -150, y: -55, size: 42, variant: "rose" as const, angle: -24, delay: 0.15 },
    { x: 150, y: -65, size: 40, variant: "pearl" as const, angle: 24, delay: 0.17 },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center overflow-hidden"
    >
      {flights.map((f, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, x: 0, y: 24, scale: 0.5 }}
          animate={{ opacity: [0, 1, 1, 0], x: f.x, y: f.y, scale: [0.5, 1.08, 0.9] }}
          transition={{ duration: 1.05, delay: f.delay, ease: [0.22, 1, 0.36, 1] }}
          className="absolute"
        >
          <RealisticButterfly size={f.size} variant={f.variant} angle={f.angle} flutter={false} />
        </motion.div>
      ))}
    </div>
  );
}
