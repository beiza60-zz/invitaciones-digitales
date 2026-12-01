import { EventCatalogExplorer } from "@/components/catalog/EventCatalogExplorer";
import { CommercialContactAndFooter } from "@/components/commercial/CommercialContactAndFooter";
import { CommercialHero } from "@/components/commercial/CommercialHero";
import { CommercialModalitiesSection } from "@/components/commercial/CommercialModalitiesSection";
import { CommercialNavbar } from "@/components/commercial/CommercialNavbar";
import { CommercialProcessAndPackages } from "@/components/commercial/CommercialProcessAndPackages";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-marfil text-carbon">
      <CommercialNavbar />

      <main className="flex-1">
        <CommercialHero />

        <CommercialModalitiesSection />

        {/* SECCIÓN PRINCIPAL DEL CATÁLOGO INTERACTIVO POR EVENTO -> ESTILO -> DISEÑO */}
        <section
          id="catalogo"
          aria-labelledby="catalogo-heading"
          className="border-t border-carbon/10 bg-marfil py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="mb-10 max-w-2xl">
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold-deep">
                Catálogo Oficial · Eventos → Estilos → Diseños
              </p>
              <h2
                id="catalogo-heading"
                className="mt-2 font-serif text-3xl font-normal text-carbon sm:text-5xl"
              >
                Explora cada celebración y prueba sus diseños
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                Selecciona el tipo de evento y su estilo visual para abrir la vista previa en
                celular o escritorio y conocer el enlace público tal como lo recibirán tus invitados.
              </p>
            </div>

            <EventCatalogExplorer />
          </div>
        </section>

        <CommercialProcessAndPackages />
      </main>

      <CommercialContactAndFooter />
    </div>
  );
}
