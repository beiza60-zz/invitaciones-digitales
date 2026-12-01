import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Smartphone, Sparkles } from "lucide-react";
import { OFFICIAL_CATALOG } from "@/data/catalog";
import { OFFICIAL_CATEGORIES } from "@/data/categories";
import { SITE_CONFIG } from "@/data/site-config";

export function CommercialHero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-marfil pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      {/* Sutil brillo cálido editorial */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-radial from-champagne/20 via-arena/25 to-transparent blur-2xl"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Columna izquierda: identidad editorial de marca */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-champagne/55 bg-blanco px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-gold-deep">
            <Sparkles className="h-3.5 w-3.5" />
            Ateliers Web · Mercado Inicial {SITE_CONFIG.mercadoInicial}
          </div>

          <h1 className="mt-6 font-serif text-[clamp(2.5rem,6vw,4.75rem)] leading-[1.03] font-normal tracking-tight text-carbon">
            Invitaciones digitales con{" "}
            <span className="italic text-gold-deep">dirección artística</span> para momentos
            irrepetibles.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {SITE_CONFIG.esloganProvisional}
          </p>
          {SITE_CONFIG.esEsloganProvisional && (
            <p className="mt-1.5 text-[11px] uppercase tracking-[0.18em] text-ink-muted">
              Eslogan provisional editable · Catálogo personalizado y diseños exclusivos
            </p>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#catalogo"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-carbon px-7 py-3 text-xs font-medium uppercase tracking-[0.18em] text-marfil transition-colors hover:bg-borgona"
            >
              Explorar catálogo ({OFFICIAL_CATALOG.length})
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <Link
              href="/vista-previa/butterfly-dreams"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-champagne/70 bg-blanco px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-carbon transition-colors hover:border-carbon"
            >
              Ver Butterfly Dreams
              <ArrowUpRight className="h-4 w-4 text-gold-deep" />
            </Link>
          </div>

          {/* Indicadores reales del sistema */}
          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-carbon/10 pt-6 sm:max-w-lg">
            <div>
              <dt className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                Celebraciones
              </dt>
              <dd className="mt-1 font-serif text-3xl text-carbon">
                {OFFICIAL_CATEGORIES.length}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                Demos vivas
              </dt>
              <dd className="mt-1 font-serif text-3xl text-carbon">
                {OFFICIAL_CATALOG.length}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                Enfoque móvil
              </dt>
              <dd className="mt-1 flex items-center gap-1.5 font-serif text-xl text-carbon sm:text-2xl">
                <Smartphone className="h-4 w-4 text-gold-deep" />
                WhatsApp
              </dd>
            </div>
          </dl>
        </div>

        {/* Columna derecha: composición fotográfica editorial + acceso a demo pública */}
        <div className="relative lg:col-span-5">
          <div className="relative mx-auto max-w-md">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-champagne/40 bg-arena shadow-[0_28px_70px_-30px_rgba(41,37,34,0.45)]">
              <Image
                src="/images/demo/xv-hero.jpg"
                alt="Presentación editorial de invitación digital para XV años"
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 440px"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-transparent" />
              <div className="absolute right-5 bottom-5 left-5 text-marfil">
                <p className="text-[10px] uppercase tracking-[0.24em] text-gold-soft">
                  Nueva edición destacada · Estilo Mariposas
                </p>
                <p className="mt-1 font-serif text-2xl">Butterfly Dreams</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Link
                    href="/invitacion/butterfly-dreams"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-marfil px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-carbon hover:bg-gold-soft"
                  >
                    Abrir como invitado
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/vista-previa"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-white/30 bg-black/35 px-4 py-1.5 text-[10px] uppercase tracking-[0.16em] text-marfil backdrop-blur-sm hover:bg-black/55"
                  >
                    Todos los diseños
                  </Link>
                </div>
              </div>
            </div>

            {/* Detalle editorial flotante complementario */}
            <div className="mt-4 hidden items-center gap-3.5 rounded-2xl border border-carbon/10 bg-blanco p-3 shadow-sm sm:flex">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-arena">
                <Image
                  src="/images/demo/wedding-editorial.jpg"
                  alt="Colección nupcial Invitaciones Digitales"
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-[0.2em] text-gold-deep">
                  Sin cuentas para tus clientes
                </p>
                <p className="truncate font-serif text-base text-carbon">
                  Enlace público único + código QR listos para compartir
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
