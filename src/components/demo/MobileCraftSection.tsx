import Image from "next/image";

const MOBILE_PRINCIPLES = [
  {
    number: "01",
    title: "Lectura vertical sin fricción",
    description:
      "Cada invitación respira en pantallas de 360px a 430px con tipografía calibrada, cero zoom forzado y ritmo de revista digital.",
  },
  {
    number: "02",
    title: "Acciones inmediatas al pulgar",
    description:
      "Abrir mapa GPS, consultar código de vestimenta y confirmar asistencia ocurre en segundos desde WhatsApp.",
  },
  {
    number: "03",
    title: "Carga ligera y multimedia curada",
    description:
      "Fotografías optimizadas y animaciones fluidas que respetan el rendimiento real en redes móviles.",
  },
];

export function MobileCraftSection() {
  return (
    <section id="vista-movil" className="bg-cream/65 py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-sm overflow-hidden rounded-[2.5rem] border border-ink/12 bg-alabaster p-3 shadow-[0_30px_70px_-30px_rgba(21,19,17,0.28)]">
            <div className="relative aspect-[9/14] overflow-hidden rounded-[2rem] bg-cream">
              <Image
                src="/images/demo/stationery-detail.jpg"
                alt="Experiencia móvil de papelería digital"
                fill
                sizes="(max-width: 1024px) 100vw, 360px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/20 to-transparent" />
              <div className="absolute right-6 bottom-7 left-6 text-ink-light">
                <p className="text-[10px] uppercase tracking-[0.28em] text-gold-soft">
                  Formato Móvil Nativo
                </p>
                <p className="mt-2 font-serif text-3xl leading-tight font-normal">
                  Pensada para vivirse en la palma de la mano
                </p>
                <p className="mt-2 text-xs text-ink-light/80">
                  Más del 85% de los invitados abre su invitación directamente desde su
                  teléfono.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold-deep">
            Ergonomía &amp; Adaptabilidad
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-ink sm:text-5xl">
            Elegancia intacta en{" "}
            <span className="italic text-gold-deep">escritorio y móvil</span>
          </h2>

          <div className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
            {MOBILE_PRINCIPLES.map((item) => (
              <div
                key={item.number}
                className="grid gap-3 py-6 sm:grid-cols-12 sm:items-baseline"
              >
                <span className="font-mono text-xs text-gold-deep sm:col-span-2">
                  {item.number}
                </span>
                <h3 className="font-serif text-2xl font-normal text-ink sm:col-span-4">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-secondary sm:col-span-6">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
