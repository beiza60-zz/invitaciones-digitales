/**
 * Ornamentos vectoriales originales para acompañar cada temática sin obstruir
 * textos ni controles en pantallas móviles.
 */

export function BotanicalVineDivider({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 280 36"
      fill="none"
      className={`mx-auto h-8 w-56 max-w-full ${className}`}
    >
      <path
        d="M12 18C52 18 82 18 118 18M162 18C198 18 228 18 268 18"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="1"
      />
      <path
        d="M126 18C132 10 138 10 140 18C142 10 148 10 154 18C148 26 142 26 140 18C138 26 132 26 126 18Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <circle cx="140" cy="18" r="2.2" fill="currentColor" />
      <path
        d="M92 18C97 13 103 13 108 18C103 23 97 23 92 18Z"
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="1"
      />
      <path
        d="M172 18C177 13 183 13 188 18C183 23 177 23 172 18Z"
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="1"
      />
    </svg>
  );
}

export function FairytaleTiaraCrest({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 68"
      fill="none"
      className={`mx-auto h-12 w-24 ${className}`}
    >
      <path
        d="M16 54H104M22 46L14 26L38 36L60 12L82 36L106 26L98 46H22Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="60" cy="9" r="2.5" fill="currentColor" />
      <circle cx="14" cy="23" r="2" fill="currentColor" />
      <circle cx="106" cy="23" r="2" fill="currentColor" />
      <circle cx="60" cy="34" r="3" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function FairytaleCastleSilhouette({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 72"
      fill="none"
      className={`mx-auto h-14 w-64 max-w-full ${className}`}
    >
      <path
        d="M16 68H304M72 68V42H96V68M104 68V30L114 16L124 30V68M136 68V24L160 8L184 24V68M196 68V30L206 16L216 30V68M224 68V42H248V68"
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M150 68V52C150 46.5 154.5 42 160 42C165.5 42 170 46.5 170 52V68"
        stroke="currentColor"
        strokeOpacity="0.65"
        strokeWidth="1.2"
      />
      <circle cx="160" cy="5" r="2" fill="currentColor" fillOpacity="0.7" />
    </svg>
  );
}

export function ArtDecoFiligree({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 260 28"
      fill="none"
      className={`mx-auto h-6 w-52 max-w-full ${className}`}
    >
      <path
        d="M8 14H106M154 14H252"
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      <path
        d="M130 3L141 14L130 25L119 14L130 3Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M112 14L119 7M148 14L141 7M112 14L119 21M148 14L141 21"
        stroke="currentColor"
        strokeOpacity="0.6"
        strokeWidth="1"
      />
    </svg>
  );
}

export function CelestialOrbitDivider({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 32"
      fill="none"
      className={`mx-auto h-7 w-48 max-w-full ${className}`}
    >
      <path
        d="M10 16H94M146 16H230"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="1"
      />
      <path
        d="M120 4L122.8 13.2L132 16L122.8 18.8L120 28L117.2 18.8L108 16L117.2 13.2L120 4Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <circle cx="76" cy="16" r="1.8" fill="currentColor" fillOpacity="0.6" />
      <circle cx="164" cy="16" r="1.8" fill="currentColor" fillOpacity="0.6" />
    </svg>
  );
}
