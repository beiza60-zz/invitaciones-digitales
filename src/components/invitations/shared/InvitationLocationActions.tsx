import { Compass, Navigation } from "lucide-react";
import { cn } from "@/lib/utils";

interface InvitationLocationActionsProps {
  mapsUrl: string;
  wazeUrl?: string;
  primaryClass: string;
  secondaryClass: string;
  square?: boolean;
}

export function InvitationLocationActions({
  mapsUrl,
  wazeUrl,
  primaryClass,
  secondaryClass,
  square = false,
}: InvitationLocationActionsProps) {
  const radius = square ? "rounded-none" : "rounded-full";

  return (
    <div className="grid grid-cols-1 gap-2.5 @[420px]:grid-cols-2">
      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "inline-flex min-h-[44px] items-center justify-center gap-2 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors",
          radius,
          primaryClass,
        )}
      >
        <Navigation className="h-3.5 w-3.5 shrink-0" />
        Google Maps
      </a>

      {wazeUrl && (
        <a
          href={wazeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "inline-flex min-h-[44px] items-center justify-center gap-2 border px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors",
            radius,
            secondaryClass,
          )}
        >
          <Compass className="h-3.5 w-3.5 shrink-0" />
          Abrir Waze
        </a>
      )}
    </div>
  );
}
