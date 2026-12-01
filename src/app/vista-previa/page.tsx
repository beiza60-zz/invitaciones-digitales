import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { EventCatalogExplorer } from "@/components/catalog/EventCatalogExplorer";

export default function PreviewDirectoryPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-marfil text-carbon">
      <header className="border-b border-carbon/10 bg-blanco/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-8">
          <Link
            href="/"
            className="inline-flex min-h-[40px] items-center gap-2 text-xs uppercase tracking-[0.18em] text-ink-secondary hover:text-carbon"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Inicio
          </Link>
          <span className="font-serif text-lg text-carbon sm:text-xl">
            Invitaciones Digitales · Catálogo por Evento
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/panel"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-champagne/65 bg-marfil px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-carbon hover:bg-arena"
            >
              Clientas y enlaces
            </Link>
            <Link
              href="/invitacion/butterfly-dreams"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-carbon px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-marfil"
            >
              Demo Butterfly Dreams
              <ExternalLink className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-14">
        <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold-deep">
          Catálogo Reorganizado · Eventos → Estilos → Diseños
        </p>
        <h1 className="mt-2 font-serif text-3xl font-normal text-carbon sm:text-5xl">
          Explora por celebración y estilo visual
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
          Cada categoría cuenta con estilos visuales propios y diseños verticales pensados
          prioritariamente para abrirse desde WhatsApp en cualquier teléfono.
        </p>

        <div className="mt-10">
          <EventCatalogExplorer />
        </div>
      </main>
    </div>
  );
}
