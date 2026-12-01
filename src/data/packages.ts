import type { ServiceModality, ServicePackage } from "@/types/domain";

export const SERVICE_MODALITIES: ServiceModality[] = [
  {
    id: "mod-catalogo",
    codigo: "Modalidad A",
    titulo: "Catálogo Personalizado",
    subtitulo: "Selección curada, personalización integral",
    descripcion:
      "Eliges uno de nuestros diseños oficiales de colección y nuestro estudio adapta por completo tus nombres, fotografías, paleta, historia, mapa, música y confirmación.",
    incluye: [
      "Elección de diseño dentro de nuestras 4 colecciones",
      "Carga profesional de fotografías y audio opcional",
      "Enlace público personalizado y código QR",
      "Entrega ágil revisada antes de publicar",
    ],
    idealPara: "Quienes buscan elegancia probada y entrega rápida.",
  },
  {
    id: "mod-exclusivo",
    codigo: "Modalidad B",
    titulo: "Diseño Exclusivo",
    subtitulo: "Dirección artística e identidad propia",
    descripcion:
      "Creamos una propuesta desde cero con composición, tipografía, ilustraciones o estructura pensada únicamente para tu evento y la personalidad de tu celebración.",
    incluye: [
      "Concepto creativo y dirección de arte a medida",
      "Estructura y animaciones exclusivas",
      "Secciones especiales según el protocolo del evento",
      "Acompañamiento directo hasta la aprobación final",
    ],
    idealPara: "Eventos que desean una pieza digital irrepetible.",
  },
];

/**
 * Paquetes configurables por la administradora.
 * Los valores de inversión son estrictamente provisionales para revisión comercial.
 */
export const CONFIGURABLE_PACKAGES: ServicePackage[] = [
  {
    id: "pkg-esencial",
    nombre: "Edición Esencial",
    subtitulo: "Para celebraciones íntimas y ágiles",
    precioProvisional: "Inversión configurable · Cotizar",
    notaConfiguracion: "Valor editable por la administradora",
    entregables: [
      "Diseño seleccionado del catálogo oficial",
      "Portada animada y datos principales",
      "Cuenta regresiva y mapa Google Maps",
      "Confirmación de asistencia (RSVP)",
      "Enlace único + código QR para compartir",
    ],
  },
  {
    id: "pkg-atelier",
    nombre: "Edición Atelier",
    subtitulo: "Nuestra experiencia editorial completa",
    precioProvisional: "Inversión configurable · Cotizar",
    notaConfiguracion: "Paquete recomendado · Precio configurable",
    destacado: true,
    entregables: [
      "Todo lo incluido en Edición Esencial",
      "Galería fotográfica editorial curada",
      "Itinerario detallado y código de vestimenta",
      "Música ambiental opcional",
      "Dedicatoria de padres, padrinos o historia",
    ],
  },
  {
    id: "pkg-exclusivo",
    nombre: "Edición Exclusiva",
    subtitulo: "Propuesta original diseñada a medida",
    precioProvisional: "Cotización personalizada",
    notaConfiguracion: "Según alcance creativo del evento",
    entregables: [
      "Dirección de arte y maquetación única",
      "Animaciones e interacciones personalizadas",
      "Módulos especiales (mesa de regalos, hospedaje, pases)",
      "Revisión privada previa y ajustes incluidos",
      "Entrega con enlace dedicado y QR de alta resolución",
    ],
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    numero: "01",
    titulo: "Eliges tu diseño o solicitas uno exclusivo",
    descripcion:
      "Exploras las colecciones, pruebas las vistas previas en tu celular y seleccionas el estilo ideal para tu celebración.",
  },
  {
    numero: "02",
    titulo: "Contactas por WhatsApp",
    descripcion:
      "Nos escribes directamente con un mensaje prellenado, sin formularios complejos ni cuentas de usuario.",
  },
  {
    numero: "03",
    titulo: "Envías tu información y fotografías",
    descripcion:
      "Compartes nombres, fecha, ubicaciones, vestimenta, música deseada y tus fotografías favoritas.",
  },
  {
    numero: "04",
    titulo: "Preparamos tu invitación",
    descripcion:
      "Nuestro estudio maqueta, optimiza las imágenes y ajusta cada detalle tipográfico y de animación.",
  },
  {
    numero: "05",
    titulo: "Revisas y apruebas",
    descripcion:
      "Recibes una vista previa real en enlace privado para validar textos, mapa y funcionamiento en celular.",
  },
  {
    numero: "06",
    titulo: "Recibes tu enlace único y código QR",
    descripcion:
      "Tu invitación queda publicada y lista para enviarse por WhatsApp a todos tus invitados.",
  },
];
