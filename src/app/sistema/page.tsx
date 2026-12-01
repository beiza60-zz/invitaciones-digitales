import { CheckCircle2, Layers, Lock, Sparkles } from "lucide-react";

const COLOR_TOKENS = [
  { name: "Ivory Canvas", hex: "#FAF8F5", sampleClass: "bg-ivory border border-ink/10" },
  { name: "Warm Cream", hex: "#F2EDE4", sampleClass: "bg-cream border border-ink/10" },
  { name: "Champagne Gold", hex: "#C5A059", sampleClass: "bg-gold text-white" },
  { name: "Editorial Rose", hex: "#B88982", sampleClass: "bg-rose text-white" },
  { name: "Obsidian Ink", hex: "#151311", sampleClass: "bg-obsidian text-ink-light" },
];

const ARCHITECTURE_PILLARS = [
  {
    icon: Layers,
    title: "Plantillas independientes",
    detail: "Contrato modular por componentKey para múltiples diseños por categoría.",
  },
  {
    icon: Lock,
    title: "Seguridad y panel privado",
    detail: "Invitaciones públicas de solo lectura + RSVP; gestión reservada a administración.",
  },
  {
    icon: Sparkles,
    title: "Base PostgreSQL + Cloudinary",
    detail: "Esquema Prisma y resolvedor multimedia listos para escalar.",
  },
];

export default function DesignSystemPage() {
  return (
    <main className="flex-1 bg-ivory text-ink">
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-24">
        <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-alabaster px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-gold-deep">
          <CheckCircle2 className="h-3.5 w-3.5 text-gold" />
          Paso 1 · Sistema de diseño y base técnica
        </div>

        <header className="mt-8 space-y-4">
          <p className="text-xs uppercase tracking-[0.28em] text-ink-muted">
            Invitaciones Digitales · Atelier Web
          </p>
          <h1 className="font-serif text-4xl font-medium tracking-tight text-ink sm:text-6xl">
            Experiencias digitales{" "}
            <span className="italic text-gold-deep">editorial &amp; interactivas</span>
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-ink-secondary">
            Base de proyecto inicializada con Next.js 16, React 19, TypeScript, Tailwind CSS v4,
            Framer Motion y Lucide React, preparada para escalar plantillas independientes,
            PostgreSQL/Prisma y recursos multimedia en Cloudinary.
          </p>
        </header>

        <div className="editorial-hairline my-12" />

        <section aria-labelledby="palette-heading" className="space-y-5">
          <h2 id="palette-heading" className="font-serif text-2xl font-medium">
            Paleta editorial &amp; tipografía
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
            {COLOR_TOKENS.map((token) => (
              <div
                key={token.name}
                className="rounded-2xl border border-ink/10 bg-alabaster p-3 shadow-xs"
              >
                <div className={`h-16 w-full rounded-xl ${token.sampleClass}`} />
                <p className="mt-3 text-sm font-medium text-ink">{token.name}</p>
                <p className="font-mono text-xs text-ink-muted">{token.hex}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="pillars-heading" className="mt-12 grid gap-4 md:grid-cols-3">
          <h2 id="pillars-heading" className="sr-only">
            Pilares de arquitectura
          </h2>
          {ARCHITECTURE_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-ink/10 bg-alabaster p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cream text-gold-deep">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-serif text-xl font-medium">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {pillar.detail}
                </p>
              </div>
            );
          })}
        </section>
      </div>
    </main>
  );
}
