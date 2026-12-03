import { cn } from "@/lib/utils";

type CalendarVariant =
  | "floral"
  | "princess"
  | "glamour"
  | "romantic"
  | "royal"
  | "editorial"
  | "cobalt"
  | "starlight"
  | "butterfly"
  | "tiana";

interface InvitationCalendarCardProps {
  fechaIso: string;
  fechaLegible: string;
  variant: CalendarVariant;
}

const WEEKDAYS = ["L", "M", "X", "J", "V", "S", "D"];

export function InvitationCalendarCard({
  fechaIso,
  fechaLegible,
  variant,
}: InvitationCalendarCardProps) {
  const date = new Date(fechaIso);
  const valid = !Number.isNaN(date.getTime());
  const year = valid ? date.getFullYear() : 2027;
  const monthIndex = valid ? date.getMonth() : 5;
  const eventDay = valid ? date.getDate() : 19;

  const monthName = new Intl.DateTimeFormat("es-ES", { month: "long" }).format(
    new Date(year, monthIndex, 1),
  );

  // Monday = 0 ... Sunday = 6
  const firstDayRaw = new Date(year, monthIndex, 1).getDay();
  const offset = (firstDayRaw + 6) % 7;
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

  const cells: (number | null)[] = [
    ...Array.from({ length: offset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const theme = {
    floral: {
      card: "rounded-3xl border border-[#C97A88]/30 bg-white/90 text-[#4E1E2B]",
      header: "text-[#6B7F6E]",
      highlight: "rounded-full bg-[#C97A88] text-white font-semibold",
    },
    princess: {
      card: "rounded-3xl border border-white bg-white/75 text-[#4A4668] backdrop-blur-md",
      header: "text-[#8D7AB8]",
      highlight: "rounded-full bg-[#8D7AB8] text-white font-semibold shadow-xs",
    },
    glamour: {
      card: "rounded-2xl border border-[#D4B06E]/35 bg-[#1B1417] text-[#F7F2EC]",
      header: "text-[#D4B06E]",
      highlight: "rounded-full bg-[#D4B06E] text-[#110E10] font-semibold",
    },
    romantic: {
      card: "rounded-3xl border border-[#B99A78]/35 bg-white text-[#2D2724]",
      header: "text-[#73826D]",
      highlight: "rounded-full bg-[#B99A78] text-white font-semibold",
    },
    royal: {
      card: "rounded-xl border border-[#CFA458]/40 bg-[#15221F] text-[#F5EFE6]",
      header: "text-[#CFA458]",
      highlight: "rounded-full bg-[#CFA458] text-[#101A18] font-semibold",
    },
    editorial: {
      card: "border border-[#141414] bg-white text-[#141414]",
      header: "text-[#6F6A64]",
      highlight: "bg-[#141414] text-white font-semibold",
    },
    cobalt: {
      card: "border border-[#17223B] bg-white text-[#17223B]",
      header: "text-[#C05A46]",
      highlight: "bg-[#C05A46] text-white font-semibold",
    },
    starlight: {
      card: "rounded-3xl border border-[#C8BEE8]/35 bg-[#232242]/90 text-[#F8F7FC]",
      header: "text-[#E8B7C8]",
      highlight: "rounded-full bg-[#E8B7C8] text-[#191830] font-semibold",
    },
    butterfly: {
      card: "rounded-[1.75rem] border border-white/85 bg-white/62 text-[#4A2559] shadow-[0_18px_40px_-18px_rgba(92,50,112,0.24)] backdrop-blur-md",
      header: "text-[#6B4E7B]",
      highlight: "rounded-full bg-[#68377B] text-white font-semibold shadow-sm",
    },
    tiana: {
      card: "rounded-[1.75rem] border border-[#E5C168]/50 bg-gradient-to-br from-[#0F2D21]/90 via-[#091E16]/94 to-[#06140E]/96 text-[#F5F0E5] shadow-[0_26px_60px_-18px_rgba(0,0,0,0.9)] backdrop-blur-md",
      header: "text-[#F2D382]",
      highlight:
        "rounded-full bg-[linear-gradient(135deg,#B58328,#FFF2B2,#CFA042)] text-[#0E1E16] font-bold shadow-sm",
    },
  }[variant];

  return (
    <div className={cn("mx-auto w-full max-w-xs p-5 text-center", theme.card)}>
      <p
        className={cn(
          "text-[10px] font-medium uppercase tracking-[0.26em]",
          theme.header,
        )}
      >
        {variant === "butterfly" || variant === "tiana"
          ? "El Gran Día"
          : "Reserva la Fecha"}
      </p>
      <p className="mt-1 font-script text-3xl capitalize">
        {monthName} {year}
      </p>

      <div className="mt-4 grid grid-cols-7 gap-1 text-[10px] opacity-65">
        {WEEKDAYS.map((day) => (
          <span key={day} className="py-1 font-mono">
            {day}
          </span>
        ))}
      </div>

      <div className="mt-1 grid grid-cols-7 gap-1 text-xs">
        {cells.map((day, idx) => (
          <div
            key={`${day ?? "empty"}-${idx}`}
            className="flex h-7 items-center justify-center"
          >
            {day !== null && (
              <span
                className={cn(
                  "flex h-7 w-7 items-center justify-center font-mono text-[11px]",
                  day === eventDay ? theme.highlight : "opacity-80",
                )}
              >
                {day}
              </span>
            )}
          </div>
        ))}
      </div>

      <p className="mt-4 border-t border-current/15 pt-3 text-[11px] opacity-80">
        {fechaLegible}
      </p>
    </div>
  );
}
