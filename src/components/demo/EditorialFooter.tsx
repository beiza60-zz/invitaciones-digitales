export function EditorialFooter() {
  return (
    <footer className="border-t border-ink/10 bg-ivory py-12 text-ink">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="font-serif text-2xl font-medium tracking-tight text-ink">
            Invitaciones Digitales
          </p>
          <p className="mt-1 text-xs uppercase tracking-[0.22em] text-ink-muted">
            Revisión Creativa · Estética Editorial Contemporánea
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs uppercase tracking-[0.18em] text-ink-secondary">
          <a href="#inicio" className="transition-colors hover:text-gold-deep">
            Inicio
          </a>
          <a href="#categorias" className="transition-colors hover:text-gold-deep">
            Categorías
          </a>
          <a href="#plantillas" className="transition-colors hover:text-gold-deep">
            Plantillas
          </a>
          <a href="#experiencia-xv" className="transition-colors hover:text-gold-deep">
            Demo XV Años
          </a>
        </div>
      </div>
    </footer>
  );
}
