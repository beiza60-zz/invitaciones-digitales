import type { ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Ornamentos botánicos y dorados luminosos en paleta lavanda-marfil nacarada
 * para Butterfly Dreams: corona ovalada, ramilletes laterales, esquinas florales,
 * hilos dorados curvos, divisores con mariposa y pétalos en suspensión.
 */

export function TornPaperEdge({
  position,
  fill = "#F8F0F6",
}: {
  position: "top" | "bottom";
  fill?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 70"
      preserveAspectRatio="none"
      className={`pointer-events-none block h-8 w-full sm:h-11 ${
        position === "bottom" ? "rotate-180" : ""
      }`}
    >
      <path
        d="M0,0 L1200,0 L1200,32 C1140,46 1090,18 1030,36 C970,52 910,22 850,38 C790,54 730,24 670,40 C610,56 550,22 490,39 C430,54 370,24 310,38 C250,52 190,26 130,42 C75,54 35,34 0,44 Z"
        fill={fill}
      />
    </svg>
  );
}

/**
 * Corona floral ovalada superior limpia en tonos lavanda y crema perla.
 */
export function HeroFloralArchCanopy({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative mx-auto aspect-[1160/556] w-full max-w-[440px] select-none @[560px]:max-w-[490px]",
        className,
      )}
    >
      <Image
        src="/images/butterfly/floral-oval-crown.png"
        alt=""
        fill
        priority
        sizes="(max-width: 680px) 96vw, 490px"
        className="object-contain object-top drop-shadow-[0_10px_22px_rgba(122,78,136,0.14)]"
      />
    </div>
  );
}

/**
 * Hilos ovalados dorados finos alrededor del encabezado y el retrato.
 */
export function HeroOvalWireframeSvg() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 420 740"
      fill="none"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 top-1 mx-auto h-[96%] w-full max-w-[430px] select-none opacity-85"
    >
      <ellipse
        cx="210"
        cy="340"
        rx="192"
        ry="312"
        stroke="url(#bdGoldLine)"
        strokeWidth="1.25"
      />
      <ellipse
        cx="210"
        cy="346"
        rx="184"
        ry="298"
        stroke="url(#bdGoldLine)"
        strokeWidth="0.7"
        strokeOpacity="0.65"
        transform="rotate(-2.5 210 346)"
      />
      {/* Perlas luminosas sutiles sobre la línea dorada */}
      <circle cx="386" cy="298" r="3" fill="#FFF8FB" stroke="#C59B5F" strokeWidth="0.8" />
      <circle cx="395" cy="410" r="2.2" fill="#FFF8FB" stroke="#C59B5F" strokeWidth="0.7" />
      <circle cx="28" cy="390" r="2.6" fill="#FFF8FB" stroke="#C59B5F" strokeWidth="0.8" />
      <defs>
        <linearGradient id="bdGoldLine" x1="0" y1="0" x2="420" y2="740" gradientUnits="userSpaceOnUse">
          <stop stopColor="#D7B784" stopOpacity="0.25" />
          <stop offset="0.35" stopColor="#C59B5F" stopOpacity="0.9" />
          <stop offset="0.7" stopColor="#D8B888" stopOpacity="0.7" />
          <stop offset="1" stopColor="#C59B5F" stopOpacity="0.15" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Ramillete compacto lavanda y marfil para los costados del retrato en arco.
 */
export function SideFloralCluster({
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
        src="/images/butterfly/floral-side-cluster.png"
        alt=""
        fill
        sizes="180px"
        className="object-contain drop-shadow-[0_8px_16px_rgba(104,55,123,0.16)]"
      />
    </div>
  );
}

/**
 * Guirnaldas de esquina luminosas en lavanda y perla ancladas a los bordes.
 */
export function FloralCornerGarland({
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
        src="/images/butterfly/floral-corner-luminous.png"
        alt=""
        fill
        sizes="190px"
        className="object-contain object-top-left drop-shadow-[0_8px_18px_rgba(122,78,136,0.14)]"
      />
    </div>
  );
}

/**
 * Divisor elegante con líneas doradas y una mariposa pequeña centrada.
 */
export function ButterflyDivider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("mx-auto flex max-w-[240px] items-center justify-center gap-3", className)}
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C59B5F]/75" />
      <svg viewBox="0 0 26 20" fill="none" className="h-4 w-5 shrink-0">
        <path
          d="M13 8C11.5 2 3.5 0.5 2.5 5.5C1.8 9 7.5 11 11.5 10.5C8 12.2 4.5 15.8 7 18C9.2 19.6 12.2 15.5 13 12.2C13.8 15.5 16.8 19.6 19 18C21.5 15.8 18 12.2 14.5 10.5C18.5 11 24.2 9 23.5 5.5C22.5 0.5 14.5 2 13 8Z"
          fill="#8E5CA3"
          fillOpacity="0.82"
          stroke="#68377B"
          strokeWidth="0.9"
        />
        <line x1="13" y1="6" x2="13" y2="15" stroke="#4A2559" strokeWidth="1.1" strokeLinecap="round" />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C59B5F]/75" />
    </div>
  );
}

/**
 * Emblema circular con borde dorado flanqueado por líneas doradas (Ceremonia, Recepción, Regalos).
 */
export function GoldIconCrest({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex max-w-xs items-center justify-center gap-3.5">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C59B5F]/75" />
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#C59B5F]/80 bg-white/80 text-[#5C3170] shadow-[0_6px_18px_-8px_rgba(92,50,112,0.35)] backdrop-blur-sm">
        {children}
      </span>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C59B5F]/75" />
    </div>
  );
}

/**
 * Pétalos lila sueltos, perlitas nacaradas y curvas doradas sutiles para secciones interiores.
 */
export function SectionAmbientAccents() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      {/* Hilos dorados laterales orgánicos */}
      <svg
        viewBox="0 0 420 500"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-55"
      >
        <path
          d="M-12,40 C55,140 -10,270 36,395 C56,450 22,490 -8,510"
          stroke="#C59B5F"
          strokeWidth="1"
          strokeOpacity="0.65"
        />
        <path
          d="M432,20 C365,130 435,270 382,390 C360,445 395,485 428,510"
          stroke="#C59B5F"
          strokeWidth="1"
          strokeOpacity="0.6"
        />
      </svg>

      {/* Pétalos lavanda translúcidos y perlas sutiles en márgenes */}
      <svg
        viewBox="0 0 28 20"
        fill="none"
        className="absolute top-12 left-6 h-4 w-5 rotate-12 opacity-65"
      >
        <path d="M2,12 C8,2 22,1 26,8 C22,17 9,19 2,12 Z" fill="url(#pGrad1)" />
        <defs>
          <linearGradient id="pGrad1" x1="0" y1="0" x2="26" y2="18">
            <stop stopColor="#B887CE" />
            <stop offset="1" stopColor="#EADAF2" />
          </linearGradient>
        </defs>
      </svg>
      <svg
        viewBox="0 0 28 20"
        fill="none"
        className="absolute right-8 bottom-14 h-4 w-5 -rotate-40 opacity-60"
      >
        <path d="M2,12 C8,2 22,1 26,8 C22,17 9,19 2,12 Z" fill="url(#pGrad2)" />
        <defs>
          <linearGradient id="pGrad2" x1="0" y1="0" x2="26" y2="18">
            <stop stopColor="#AE78C4" />
            <stop offset="1" stopColor="#F0E2F6" />
          </linearGradient>
        </defs>
      </svg>
      <span className="absolute top-28 right-5 h-2.5 w-2.5 rounded-full bg-radial from-white via-[#F5EDF7] to-[#D4B7D9] shadow-xs opacity-75" />
      <span className="absolute bottom-24 left-8 h-2 w-2 rounded-full bg-radial from-white via-[#F5EDF7] to-[#D4B7D9] shadow-xs opacity-70" />
    </div>
  );
}

export function DressCodeAttireIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 90"
      fill="none"
      className={cn("h-16 w-24 shrink-0 select-none @[560px]:h-18 @[560px]:w-28", className)}
    >
      <g transform="translate(8, 4)">
        <path
          d="M18 10L26 7L34 10L39 32L34 35L32 76H20L18 35L13 32L18 10Z"
          fill="#2D1E36"
        />
        <path d="M22 9L26 21L30 9" fill="#FDFBFA" />
        <path d="M24 12L26 14L28 12L26 10.5L24 12Z" fill="#C59B5F" />
      </g>

      <g transform="translate(56, 4)">
        <path
          d="M22 10C22 8.5 32 8.5 32 10L30 28L46 76H8L24 28L22 10Z"
          fill="#68377B"
        />
        <path d="M24 28H30" stroke="#D5B27B" strokeWidth="1.5" />
        <path d="M20 42L13 74M34 42L41 74" stroke="#B481C8" strokeOpacity="0.55" strokeWidth="1" />
      </g>
    </svg>
  );
}
