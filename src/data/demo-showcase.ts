import type { EventCategorySlug } from "@/types/domain";

export interface DemoCategoryItem {
  index: string;
  slug: EventCategorySlug;
  nombre: string;
  subtitulo: string;
  descripcion: string;
  imagen: string;
  imagenAlt: string;
  paleta: string[];
  modulosClave: string[];
}

export interface DemoTemplateItem {
  id: string;
  slug: string;
  titulo: string;
  subtitulo: string;
  categoriaSlug: EventCategorySlug;
  categoriaLabel: string;
  estilo: string;
  imagen: string;
  monograma: string;
  paleta: string[];
  destacada?: boolean;
}

export const DEMO_CATEGORIES: DemoCategoryItem[] = [
  {
    index: "01",
    slug: "quinceaneros",
    nombre: "Quinceañeros",
    subtitulo: "Alta costura digital y relatos de ensueño",
    descripcion:
      "Portadas animadas con apertura de sello, música ambiental, galería editorial de estudio, itinerario de gala, vestimenta y pase digital con confirmación instantánea.",
    imagen: "/images/demo/xv-hero.jpg",
    imagenAlt: "Retrato editorial de quinceañera en vestido marfil y champagne",
    paleta: ["#FAF8F5", "#C5A059", "#B88982", "#151311"],
    modulosClave: [
      "Portada animada",
      "Cuenta regresiva",
      "Galería estudio",
      "RSVP inteligente",
    ],
  },
  {
    index: "02",
    slug: "matrimonios",
    nombre: "Matrimonios",
    subtitulo: "Papelería fina contemporánea en formato web",
    descripcion:
      "Narrativa de historia de amor, cronograma de ceremonia y recepción, sugerencias de hospedaje, mesa de regalos y confirmación por familia o acompañante.",
    imagen: "/images/demo/wedding-editorial.jpg",
    imagenAlt: "Mesa editorial de matrimonio con velas y lino marfil",
    paleta: ["#FAF8F5", "#E3CEA1", "#7C8B78", "#221F1C"],
    modulosClave: [
      "Historia editorial",
      "Mapa ceremonia y recepción",
      "Mesa de regalos",
      "Pases por invitado",
    ],
  },
  {
    index: "03",
    slug: "cumpleanos",
    nombre: "Cumpleaños",
    subtitulo: "Celebraciones íntimas y soirées nocturnas",
    descripcion:
      "Diseños versátiles desde cenas privadas a la luz de las velas hasta fiestas de década con playlist colaborativa y código de vestimenta.",
    imagen: "/images/demo/celebration-gala.jpg",
    imagenAlt: "Brindis nocturno con copas de cristal y luz cálida",
    paleta: ["#151311", "#C5A059", "#F2EDE4", "#565049"],
    modulosClave: [
      "Estética nocturna",
      "Playlist sugerida",
      "Ubicación GPS",
      "Confirmación rápida",
    ],
  },
  {
    index: "04",
    slug: "bautizos",
    nombre: "Bautizos",
    subtitulo: "Delicadeza botánica y serenidad atemporal",
    descripcion:
      "Composición luminosa en tonos lino y salvia con mención especial a padres y padrinos, horario de parroquia y recepción familiar.",
    imagen: "/images/demo/stationery-detail.jpg",
    imagenAlt: "Papelería fina con sello dorado y rosas blancas sobre mármol",
    paleta: ["#FAF8F5", "#F2EDE4", "#7C8B78", "#C5A059"],
    modulosClave: [
      "Dedicatoria padrinos",
      "Ruta a parroquia",
      "Álbum familiar",
      "Asistencia",
    ],
  },
  {
    index: "05",
    slug: "graduaciones",
    nombre: "Graduaciones",
    subtitulo: "Logros académicos con distinción sobria",
    descripcion:
      "Tipografía de alto contraste y estructura limpia para ceremonias de grado, cenas de honor y celebraciones de generación.",
    imagen: "/images/demo/celebration-gala.jpg",
    imagenAlt: "Celebración de gala con detalles en oro envejecido",
    paleta: ["#151311", "#E3CEA1", "#FAF8F5", "#9C7A38"],
    modulosClave: [
      "Programa académico",
      "Código formal",
      "Galería recuerdos",
      "Confirmación",
    ],
  },
  {
    index: "06",
    slug: "baby-showers",
    nombre: "Baby Showers",
    subtitulo: "Ternura editorial sin clichés infantiles",
    descripcion:
      "Estética orgánica en algodón, crema y rosa empolvado para recibir una nueva vida con elegancia, lista de deseos y detalles del encuentro.",
    imagen: "/images/demo/stationery-detail.jpg",
    imagenAlt: "Detalle editorial cálido en tonos marfil y seda champagne",
    paleta: ["#FAF8F5", "#F2EDE4", "#B88982", "#C5A059"],
    modulosClave: [
      "Lista de obsequios",
      "Notas de bienvenida",
      "Mapa del salón",
      "RSVP",
    ],
  },
  {
    index: "07",
    slug: "empresariales",
    nombre: "Eventos Empresariales",
    subtitulo: "Lanzamientos, galas y cumbres ejecutivas",
    descripcion:
      "Arquitectura sobria y corporativa para cenas de fin de año, inauguraciones y encuentros de marca con agenda por bloques y registro ágil.",
    imagen: "/images/demo/wedding-editorial.jpg",
    imagenAlt: "Montaje arquitectónico para cena de gala ejecutiva",
    paleta: ["#151311", "#221F1C", "#C5A059", "#FAF8F5"],
    modulosClave: [
      "Agenda ejecutiva",
      "Dress code gala",
      "Valet & acceso",
      "Acreditación RSVP",
    ],
  },
  {
    index: "08",
    slug: "celebraciones-especiales",
    nombre: "Celebraciones Especiales",
    subtitulo: "Aniversarios, renovaciones y momentos únicos",
    descripcion:
      "Diseños a medida para bodas de plata y oro, pedidas de mano o cenas conmemorativas pensadas como piezas digitales de colección.",
    imagen: "/images/demo/xv-hero.jpg",
    imagenAlt: "Ambiente luminoso de celebración especial en villa clásica",
    paleta: ["#FAF8F5", "#C5A059", "#565049", "#151311"],
    modulosClave: [
      "Línea del tiempo",
      "Galería homenaje",
      "Dedicatorias",
      "Confirmación",
    ],
  },
];

export const DEMO_TEMPLATES: DemoTemplateItem[] = [
  {
    id: "tpl-villa-serena",
    slug: "valentina-xv-villa-serena",
    titulo: "Villa Serena",
    subtitulo: "Valentina · XV Años",
    categoriaSlug: "quinceaneros",
    categoriaLabel: "Quinceañeros",
    estilo: "Marfil & Oro Envejecido",
    imagen: "/images/demo/xv-hero.jpg",
    monograma: "V · XV",
    paleta: ["#FAF8F5", "#C5A059", "#B88982", "#151311"],
    destacada: true,
  },
  {
    id: "tpl-toscana-lino",
    slug: "toscana-lino-matrimonio",
    titulo: "Toscana & Lino",
    subtitulo: "Camila & Sebastián",
    categoriaSlug: "matrimonios",
    categoriaLabel: "Matrimonios",
    estilo: "Editorial Botánico",
    imagen: "/images/demo/wedding-editorial.jpg",
    monograma: "C & S",
    paleta: ["#FAF8F5", "#E3CEA1", "#7C8B78", "#221F1C"],
  },
  {
    id: "tpl-nocturno-cristal",
    slug: "nocturno-cristal-gala",
    titulo: "Nocturno Cristal",
    subtitulo: "Treinta · Soirée Privée",
    categoriaSlug: "cumpleanos",
    categoriaLabel: "Cumpleaños",
    estilo: "Obsidiana & Champagne",
    imagen: "/images/demo/celebration-gala.jpg",
    monograma: "XXX",
    paleta: ["#151311", "#C5A059", "#F2EDE4"],
  },
  {
    id: "tpl-atelier-sello",
    slug: "atelier-sello-bautizo",
    titulo: "Sello de Lino",
    subtitulo: "Mateo · Bautizo",
    categoriaSlug: "bautizos",
    categoriaLabel: "Bautizos",
    estilo: "Papelería Clásica",
    imagen: "/images/demo/stationery-detail.jpg",
    monograma: "M",
    paleta: ["#FAF8F5", "#F2EDE4", "#C5A059", "#7C8B78"],
  },
  {
    id: "tpl-palacio-aurum",
    slug: "palacio-aurum-xv",
    titulo: "Palacio Aurum",
    subtitulo: "Isabella · XV Años",
    categoriaSlug: "quinceaneros",
    categoriaLabel: "Quinceañeros",
    estilo: "Nocturno Dorado",
    imagen: "/images/demo/celebration-gala.jpg",
    monograma: "I · XV",
    paleta: ["#151311", "#E3CEA1", "#B88982"],
  },
  {
    id: "tpl-cumbre-ejecutiva",
    slug: "cumbre-ejecutiva-gala",
    titulo: "Gala Corporativa",
    subtitulo: "Aniversario Maison 2026",
    categoriaSlug: "empresariales",
    categoriaLabel: "Empresariales",
    estilo: "Monocromo Arquitectónico",
    imagen: "/images/demo/wedding-editorial.jpg",
    monograma: "M · 26",
    paleta: ["#151311", "#221F1C", "#C5A059", "#FAF8F5"],
  },
];

export const QUINCEANERA_DEMO_DATA = {
  protagonista: "Valentina Morales",
  tituloCorto: "Valentina",
  edad: "XV Años",
  fechaIso: "2027-06-19T19:00:00-04:00",
  fechaTexto: "Sábado, 19 de Junio · 2027",
  horaTexto: "19:00 hrs",
  citaEditorial:
    "Hay instantes que merecen detener el tiempo y celebrarse rodeados de quienes iluminan nuestra historia.",
  padres: ["Alejandro Morales", "Sofía Mendoza de Morales"],
  padrinos: ["Carlos Mendoza", "Lucía Herrera"],
  itinerario: [
    {
      hora: "18:30 hrs",
      titulo: "Ceremonia de Acción de Gracias",
      lugar: "Capilla Santa María de los Ángeles",
      nota: "Agradecemos puntualidad 15 minutos antes",
    },
    {
      hora: "20:00 hrs",
      titulo: "Cóctel de Bienvenida en el Jardín",
      lugar: "Terrazas de Villa Serena",
      nota: "Cuarteto de cuerdas & barra botánica",
    },
    {
      hora: "21:15 hrs",
      titulo: "Vals & Cena de Gala",
      lugar: "Salón Orangerie · Villa Serena",
      nota: "Brindis principal y celebración hasta el amanecer",
    },
  ],
  ubicacion: {
    recinto: "Villa Serena · Jardín & Orangerie",
    direccion: "Av. de los Olivos 480, Valle Escondido",
    ciudad: "Ciudad Jardín",
    referencia:
      "Ingreso principal por portón sur · Servicio de valet parking incluido",
    mapsUrl: "https://maps.google.com/?q=Villa+Serena+Jardin",
  },
  vestimenta: {
    etiqueta: "Formal · Etiqueta de Jardín Nocturno",
    nota: "Sugerimos tonos neutros, arena, champagne o esmeralda profundo. Reservamos el blanco y marfil para la quinceañera.",
    colores: [
      { nombre: "Champagne", hex: "#DFC89B" },
      { nombre: "Oro Antiguo", hex: "#B8934E" },
      { nombre: "Rosa Velado", hex: "#B88982" },
      { nombre: "Salvia", hex: "#7C8B78" },
      { nombre: "Obsidiana", hex: "#1B1917" },
    ],
  },
  galeria: [
    {
      src: "/images/demo/xv-hero.jpg",
      titulo: "Retrato en la terraza",
      pie: "Sesión editorial · Luz de tarde",
    },
    {
      src: "/images/demo/stationery-detail.jpg",
      titulo: "Detalles del atelier",
      pie: "Papelería & sello conmemorativo",
    },
    {
      src: "/images/demo/wedding-editorial.jpg",
      titulo: "La mesa de gala",
      pie: "Inspiración nocturna en Villa Serena",
    },
  ],
};
