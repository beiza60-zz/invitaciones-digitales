import type { MediaAsset } from "@/lib/media/cloudinary";

/** Core event categories supported by the platform (9 official celebrations). */
export type EventCategorySlug =
  | "quinceaneros"
  | "matrimonios"
  | "cumpleanos"
  | "bautizos"
  | "graduaciones"
  | "baby-showers"
  | "aniversarios"
  | "empresariales"
  | "celebraciones-especiales";

/** Official creative collections kept as internal/complementary artistic classification. */
export type CollectionSlug =
  | "romantic-atelier"
  | "royal-glamour"
  | "editorial-muse"
  | "pearl-dreams";

export type InvitationStatus =
  | "borrador"
  | "vista_previa"
  | "publicada"
  | "archivada";
export type RsvpStatus = "confirmado" | "pendiente" | "declinado";

export type PriceTier = "esencial" | "atelier" | "exclusivo" | "cotizar";

/** Distinct structural architectures so the 8 catalog products are not superficial clones. */
export type InvitationLayoutArchitecture =
  | "satin-envelope-ceremony"
  | "pearl-ribbon-split"
  | "velvet-cinema-reveal"
  | "crest-monogram-gate"
  | "magazine-issue-cover"
  | "asymmetric-lookbook"
  | "iridescent-glass-veil"
  | "celestial-halo-frames"
  | "butterfly-dreams-editorial"
  | "tiana-bayou-princess";

/** Configurable sections that can be shown, hidden, and ordered per invitation. */
export type InvitationSectionKey =
  | "portada"
  | "protagonista"
  | "musica"
  | "mensaje"
  | "familiares"
  | "calendario"
  | "cuenta_regresiva"
  | "ceremonia_recepcion"
  | "itinerario"
  | "ubicacion"
  | "vestimenta"
  | "galeria"
  | "sugerir_cancion"
  | "mesa_regalos"
  | "rsvp"
  | "compartir_fotos"
  | "agradecimiento";

/** Visual style available within a specific event category. */
export interface EventStyleDefinition {
  slug: string;
  nombre: string;
  descripcion: string;
  paletaReferencia: string[];
}

/** Mirrors the `Evento` entity in PostgreSQL / Prisma. */
export interface EventCategory {
  id: string;
  slug: EventCategorySlug;
  nombre: string;
  subtitulo: string;
  descripcion: string;
  acentoColor: string;
  etiquetaDestacada?: string;
}

/** Collection definition grouping design direction, materials, and animations. */
export interface CollectionDefinition {
  id: string;
  slug: CollectionSlug;
  numero: string;
  nombre: string;
  concepto: string;
  descripcion: string;
  elementos: string[];
  animaciones: string[];
  paleta: { nombre: string; hex: string }[];
  tipografiaMood: string;
  imagenMood: string;
  imagenAlt: string;
}

/** Style tokens allowing each template to define its own visual identity. */
export interface TemplateStyleTokens {
  paletteName: string;
  background: string;
  surface: string;
  ink: string;
  accent: string;
  secondaryAccent?: string;
  coverVariant: "editorial-seal" | "botanical-veil" | "nocturne-monogram";
}

/** Mirrors the `Plantilla` entity and links to an independent template renderer. */
export interface InvitationTemplateMeta {
  id: string;
  slug: string;
  /** Unique key used by the template registry to load an independent component tree. */
  componentKey: string;
  nombre: string;
  eventoSlug: EventCategorySlug;
  estilo: string;
  descripcion: string;
  esPremium: boolean;
  disponibleVistaPrevia: boolean;
  tokens: TemplateStyleTokens;
  portadaPreview: MediaAsset;
  caracteristicas: string[];
}

/** Commercial catalog product organized by Event -> Style, with Collection as complementary artistic tag. */
export interface CatalogProduct {
  id: string;
  slug: string;
  nombre: string;
  eventoSlug: EventCategorySlug;
  eventoNombre: string;
  estiloSlug: string;
  estilo: string;
  coleccionSlug: CollectionSlug;
  coleccionNombre: string;
  arquitectura: InvitationLayoutArchitecture;
  descripcionCorta: string;
  caracteristicas: string[];
  paleta: string[];
  portada: MediaAsset;
  galeriaAdicional: MediaAsset[];
  precioConfigurable: {
    etiqueta: string;
    rango: PriceTier;
    esProvisional: boolean;
  };
  estadoPublicacion: Extract<InvitationStatus, "publicada" | "vista_previa">;
  rutaDemo: string;
  rutaInvitacionEjemplo: string;
}

/** Editable content payload separated completely from template visual structure. */
export interface InvitationContentData {
  slug: string;
  productoSlug: string;
  coleccionSlug: CollectionSlug;
  eventoSlug: EventCategorySlug;
  estiloNombre: string;
  arquitectura: InvitationLayoutArchitecture;
  /** Optional ordered list of sections to render; defaults to all applicable sections. */
  seccionesVisibles?: InvitationSectionKey[];
  etiquetaSuperior: string;
  tituloPrincipal: string;
  subtituloProtagonista: string;
  edicionNumero?: string;
  monograma: string;
  citaDedicatoria: string;
  anfitriones?: {
    etiqueta: string;
    nombres: string[];
  };
  padrinos?: {
    etiqueta: string;
    nombres: string[];
  };
  fechaIso: string;
  fechaLegible: string;
  horaPrincipal: string;
  itinerario: {
    hora: string;
    titulo: string;
    lugar: string;
    detalle?: string;
    icono?:
      | "ceremonia"
      | "recepcion"
      | "fotos"
      | "cena"
      | "brindis"
      | "fiesta"
      | "cierre";
  }[];
  ceremonia?: {
    lugar: string;
    direccion: string;
    hora: string;
    mapsUrl: string;
    wazeUrl?: string;
  };
  recepcion?: {
    lugar: string;
    direccion: string;
    hora: string;
    mapsUrl: string;
    wazeUrl?: string;
  };
  ubicacion: {
    recinto: string;
    direccion: string;
    ciudad: string;
    referencia: string;
    mapsUrl: string;
    wazeUrl?: string;
  };
  vestimenta: {
    etiqueta: string;
    indicacion: string;
    restricciones?: string;
    paletaSugerida: { nombre: string; hex: string }[];
  };
  fotografias: {
    portada: MediaAsset;
    secundaria: MediaAsset;
    cierre?: MediaAsset;
    galeria: MediaAsset[];
  };
  audioOpcional?: {
    tituloPista: string;
    interprete: string;
    portadaUrl?: string;
    audioUrl?: string;
    asset?: MediaAsset;
  };
  mesaRegalos?: {
    habilitada: boolean;
    mensajePrincipal: string;
    mensajeModal: string;
    qrImagenUrl?: string;
    datosBancarios?: {
      banco: string;
      titular: string;
      numeroCuenta: string;
      moneda?: string;
    };
  };
  seccionesOpcionales?: {
    mesaRegalosNota?: string;
    hospedajeNota?: string;
  };
  agradecimientoFinal?: {
    titulo: string;
    mensaje: string;
    firma: string;
  };
  rsvpConfig: {
    fechaLimiteTexto: string;
    maxPasesEjemplo: number;
    permitirNotaCancion: boolean;
  };
}

export interface ServiceModality {
  id: string;
  codigo: string;
  titulo: string;
  subtitulo: string;
  descripcion: string;
  incluye: string[];
  idealPara: string;
}

export interface ServicePackage {
  id: string;
  nombre: string;
  subtitulo: string;
  precioProvisional: string;
  notaConfiguracion: string;
  destacado?: boolean;
  entregables: string[];
}

export interface CommercialSiteConfig {
  marca: string;
  esloganProvisional: string;
  esEsloganProvisional: boolean;
  mercadoInicial: string;
  whatsapp: {
    /** Dejar vacío hasta definir el número comercial oficial de Bolivia. */
    numeroDefinitivo: string;
    etiquetaProvisional: string;
    esProvisional: boolean;
    mensajeBase: string;
  };
  redesSociales: {
    nombre: string;
    handleProvisional: string;
    url: string;
    esProvisional: boolean;
  }[];
}

/** Mirrors the `Cliente` entity in PostgreSQL / Prisma. */
export interface ClientRecord {
  id: string;
  nombreCompleto: string;
  email: string;
  telefono?: string;
  notas?: string;
  creadoEn: string;
}

/** Mirrors the `Confirmacion` entity in PostgreSQL / Prisma. */
export interface RsvpConfirmation {
  id: string;
  invitacionId: string;
  nombreInvitado: string;
  estado: RsvpStatus;
  cantidadPases: number;
  restriccionesAlimentarias?: string;
  cancionSugerida?: string;
  mensaje?: string;
  confirmadoEn: string;
}

/** Public-facing invitation payload (safe to expose on public routes). */
export interface PublicInvitationRecord {
  id: string;
  slug: string;
  titulo: string;
  estado: Extract<InvitationStatus, "vista_previa" | "publicada">;
  eventoSlug: EventCategorySlug;
  plantillaId: string;
  fechaEventoIso: string;
  musicaFondo?: MediaAsset;
  galeria: MediaAsset[];
}
