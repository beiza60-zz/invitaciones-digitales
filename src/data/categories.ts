import type { EventCategory, EventStyleDefinition } from "@/types/domain";

export interface EventCategoryShowcase extends EventCategory {
  indice: string;
  imagen: string;
  imagenAlt: string;
  modulosClave: string[];
  estilosDisponibles: EventStyleDefinition[];
}

export const OFFICIAL_CATEGORIES: EventCategoryShowcase[] = [
  {
    id: "cat-xv",
    indice: "01",
    slug: "quinceaneros",
    nombre: "XV años",
    subtitulo: "Estilos desde cuento encantado hasta gala nocturna",
    descripcion:
      "Portadas animadas, retratos protagonistas, dedicatorias de padres y padrinos, calendario, itinerario, Maps/Waze, galería, música y confirmación RSVP.",
    acentoColor: "#D8A6AC",
    etiquetaDestacada: "Más solicitada",
    imagen: "/images/demo/xv-hero.jpg",
    imagenAlt: "Retrato editorial para invitación de XV años",
    modulosClave: [
      "Apertura animada",
      "Calendario",
      "Padres y padrinos",
      "RSVP móvil",
    ],
    estilosDisponibles: [
      {
        slug: "mariposas",
        nombre: "Mariposas",
        descripcion:
          "Diseño editorial moderno y delicado con mariposas traslúcidas animadas, blanco perlado, marfil, morado profundo y malva.",
        paletaReferencia: ["#FDFBFA", "#4A2559", "#9E708E"],
      },
      {
        slug: "princesa-de-cuento",
        nombre: "Princesa de cuento",
        descripcion:
          "Fantasía elegante con tiaras doradas, flores de loto encantadas, luciérnagas del bayou, castillos y tonos verde esmeralda musgo, champán o lavanda real.",
        paletaReferencia: ["#09100B", "#162A1B", "#E5C277"],
      },
      {
        slug: "floral",
        nombre: "Floral",
        descripcion:
          "Ornamentos botánicos, marcos arqueados con flores de jardín y paleta en rosa empolvado y salvia.",
        paletaReferencia: ["#FDF6F7", "#C97A88", "#6B7F6E"],
      },
      {
        slug: "glamour",
        nombre: "Glamour",
        descripcion:
          "Noche de gala en terciopelo negro, borgoña y champagne con actos ceremoniales y destellos discretos.",
        paletaReferencia: ["#110E10", "#641F32", "#D4B06E"],
      },
      {
        slug: "vintage",
        nombre: "Vintage",
        descripcion:
          "Papelería nostálgica con sellos de lacre, marcos grabados y tipografía clásica atemporal.",
        paletaReferencia: ["#F6EFE5", "#A68462", "#4B3B31"],
      },
      {
        slug: "moderno",
        nombre: "Moderno",
        descripcion:
          "Composición limpia con fotografía amplia, bloques dinámicos y estética contemporánea.",
        paletaReferencia: ["#FFFFFF", "#292522", "#B99A78"],
      },
      {
        slug: "minimalista",
        nombre: "Minimalista",
        descripcion:
          "Aire editorial, tipografía precisa y equilibrio sereno sin ornamentos recargados.",
        paletaReferencia: ["#F8F5F0", "#292522", "#E7DED2"],
      },
      {
        slug: "elegante",
        nombre: "Elegante",
        descripcion:
          "Equilibrio clásico de salón, detalles sutiles y ritmo ceremonial.",
        paletaReferencia: ["#FAF7F2", "#B99A78", "#2D2724"],
      },
      {
        slug: "fantasia",
        nombre: "Fantasía",
        descripcion:
          "Capas translúcidas, halos estelares y atmósferas etéreas luminosas.",
        paletaReferencia: ["#191830", "#C8BEE8", "#E8B7C8"],
      },
      {
        slug: "tematico",
        nombre: "Temático",
        descripcion:
          "Propuestas personalizadas inspiradas en el motivo especial de la celebración.",
        paletaReferencia: ["#292522", "#D8A6AC", "#B99A78"],
      },
    ],
  },
  {
    id: "cat-matrimonios",
    indice: "02",
    slug: "matrimonios",
    nombre: "Matrimonios",
    subtitulo: "Estilos nupciales con identidad propia",
    descripcion:
      "Historia de los novios, ceremonia y recepción con acceso a Google Maps y Waze, código de vestimenta, hospedaje, mesa de regalos y pases RSVP.",
    acentoColor: "#B99A78",
    etiquetaDestacada: "Colección nupcial",
    imagen: "/images/demo/wedding-editorial.jpg",
    imagenAlt: "Montaje editorial de matrimonio con lino marfil y velas",
    modulosClave: [
      "Historia de pareja",
      "Maps & Waze",
      "Mesa de regalos",
      "Pases RSVP",
    ],
    estilosDisponibles: [
      {
        slug: "romantico",
        nombre: "Romántico",
        descripcion:
          "Cintas de satén o perlas, dípticos suaves, marfil cálido, salvia y prosa íntima.",
        paletaReferencia: ["#FAF7F2", "#B99A78", "#73826D"],
      },
      {
        slug: "royal",
        nombre: "Royal",
        descripcion:
          "Escudo heráldico, recepciones nocturnas en esmeralda profundo, ciruela y oro bruñido.",
        paletaReferencia: ["#101A18", "#CFA458", "#4B1D30"],
      },
      {
        slug: "editorial",
        nombre: "Editorial",
        descripcion:
          "Estética de revista de moda, asimetría limpia, fotografía protagonista y tipografía Bodoni.",
        paletaReferencia: ["#FFFFFF", "#141414", "#D8D2C9"],
      },
      {
        slug: "vintage",
        nombre: "Vintage",
        descripcion: "Encaje sutil, papel algodón y recuerdos atemporales.",
        paletaReferencia: ["#F6EFE5", "#A68462", "#4B3B31"],
      },
      {
        slug: "floral",
        nombre: "Floral",
        descripcion:
          "Ilustraciones botánicas y jardines en flor para bodas de día.",
        paletaReferencia: ["#FAF8F5", "#A6AA91", "#D8A6AC"],
      },
      {
        slug: "minimalista",
        nombre: "Minimalista",
        descripcion:
          "Líneas puras, jerarquía tipográfica y foco absoluto en los novios.",
        paletaReferencia: ["#FFFFFF", "#292522", "#E7DED2"],
      },
      {
        slug: "clasico",
        nombre: "Clásico",
        descripcion:
          "Protocolo tradicional refinado con caligrafía moderada y estructura sobria.",
        paletaReferencia: ["#F8F5F0", "#292522", "#B99A78"],
      },
      {
        slug: "moderno",
        nombre: "Moderno",
        descripcion:
          "Bloques contemporáneos y microinteracciones frescas para parejas actuales.",
        paletaReferencia: ["#F8F5F0", "#1E1E1E", "#73826D"],
      },
      {
        slug: "rustico",
        nombre: "Rústico",
        descripcion:
          "Tonos tierra, oliva y textura natural ideal para fincas, viñedos y haciendas.",
        paletaReferencia: ["#F4EFE6", "#73826D", "#8B5E3C"],
      },
    ],
  },
  {
    id: "cat-cumpleanos",
    indice: "03",
    slug: "cumpleanos",
    nombre: "Cumpleaños",
    subtitulo: "Desde ediciones de revista hasta fiestas estelares",
    descripcion:
      "Invitaciones con personalidad para 18, 25, 30, 40 o 50 años: portadas tipo revista, playlist colaborativa, dress code y confirmación ágil.",
    acentoColor: "#17223B",
    imagen: "/images/demo/celebration-gala.jpg",
    imagenAlt: "Brindis nocturno de cumpleaños con copas de cristal",
    modulosClave: [
      "Portada edición",
      "Playlist RSVP",
      "Dress code",
      "Maps & Waze",
    ],
    estilosDisponibles: [
      {
        slug: "editorial",
        nombre: "Editorial",
        descripcion:
          "Estilo revista de moda con número grande de aniversario, azul cobalto y acento terracota.",
        paletaReferencia: ["#17223B", "#F9F8F5", "#C05A46"],
      },
      {
        slug: "fantasia",
        nombre: "Fantasía",
        descripcion:
          "Atmósfera nocturna estelar con halos luminosos, lavanda iridiscente y marcos flotantes.",
        paletaReferencia: ["#191830", "#C8BEE8", "#E8B7C8"],
      },
      {
        slug: "gala-nocturna",
        nombre: "Gala Nocturna",
        descripcion:
          "Cóctel elegante con iluminación cálida y tonos oscuros sofisticados.",
        paletaReferencia: ["#151211", "#641F32", "#D4B06E"],
      },
      {
        slug: "minimalista",
        nombre: "Minimalista",
        descripcion:
          "Cenas íntimas y celebraciones privadas con diseño limpio y directo.",
        paletaReferencia: ["#F8F5F0", "#292522", "#B99A78"],
      },
      {
        slug: "vintage",
        nombre: "Vintage",
        descripcion:
          "Inspiración retro elegante con detalles tipográficos clásicos.",
        paletaReferencia: ["#F4EDE2", "#6E4F3A", "#C05A46"],
      },
      {
        slug: "tematico",
        nombre: "Temático",
        descripcion:
          "Adaptación visual a fiestas temáticas con código de vestimenta especial.",
        paletaReferencia: ["#1E1E1E", "#B99A78", "#E7DED2"],
      },
    ],
  },
  {
    id: "cat-bautizos",
    indice: "04",
    slug: "bautizos",
    nombre: "Bautizos",
    subtitulo: "Serenidad, ternura y detalles botánicos",
    descripcion:
      "Composiciones luminosas con dedicatoria de padres y padrinos, ubicación de parroquia y recepción familiar.",
    acentoColor: "#A6AA91",
    imagen: "/images/demo/stationery-detail.jpg",
    imagenAlt: "Detalle luminoso con rosas blancas y ramas de olivo",
    modulosClave: [
      "Padres y padrinos",
      "Parroquia y salón",
      "Álbum",
      "Confirmación",
    ],
    estilosDisponibles: [
      {
        slug: "botanico",
        nombre: "Botánico",
        descripcion:
          "Ramas de olivo, lino suave y marcos delicados en verde salvia.",
        paletaReferencia: ["#F8F5F0", "#A6AA91", "#B99A78"],
      },
      {
        slug: "clasico",
        nombre: "Clásico",
        descripcion: "Cruz sutil, tonos crema y tipografía tradicional serena.",
        paletaReferencia: ["#FAF7F2", "#B99A78", "#292522"],
      },
      {
        slug: "minimalista",
        nombre: "Minimalista",
        descripcion: "Blancos luminosos y fotografía protagonista del bebé.",
        paletaReferencia: ["#FFFFFF", "#E7DED2", "#59524B"],
      },
      {
        slug: "acuarela",
        nombre: "Acuarela",
        descripcion: "Trazos suaves pastel con detalles artesanales.",
        paletaReferencia: ["#F6F8FB", "#DCE7F2", "#B99A78"],
      },
      {
        slug: "celestial",
        nombre: "Celestial",
        descripcion: "Destellos suaves, nubes y tonos perla o azul cielo.",
        paletaReferencia: ["#FBFBFD", "#DCE7F2", "#D9D5E9"],
      },
    ],
  },
  {
    id: "cat-graduaciones",
    indice: "05",
    slug: "graduaciones",
    nombre: "Graduaciones",
    subtitulo: "Logros académicos con distinción",
    descripcion:
      "Programas claros para actos de colación, brindis familiares y cenas de honor.",
    acentoColor: "#292522",
    imagen: "/images/demo/celebration-gala.jpg",
    imagenAlt: "Mesa iluminada con velas para cena de graduación",
    modulosClave: [
      "Programa académico",
      "Etiqueta formal",
      "Ubicación",
      "Confirmación",
    ],
    estilosDisponibles: [
      {
        slug: "academico-clasico",
        nombre: "Académico Clásico",
        descripcion:
          "Escudos sobrios, azul marino o borgoña y tipografía institucional.",
        paletaReferencia: ["#17223B", "#F8F5F0", "#B99A78"],
      },
      {
        slug: "gala-oscura",
        nombre: "Gala Oscura",
        descripcion: "Estética de noche de graduación con acentos metálicos.",
        paletaReferencia: ["#141012", "#D4B06E", "#F7F2EC"],
      },
      {
        slug: "editorial",
        nombre: "Editorial",
        descripcion:
          "Retrato del graduado a gran escala con cronograma tipo dossier.",
        paletaReferencia: ["#FFFFFF", "#141414", "#E7DED2"],
      },
      {
        slug: "moderno",
        nombre: "Moderno",
        descripcion:
          "Diseño limpio y ágil pensado para compartir entre colegas y familia.",
        paletaReferencia: ["#F8F5F0", "#292522", "#6B7F6E"],
      },
    ],
  },
  {
    id: "cat-baby-showers",
    indice: "06",
    slug: "baby-showers",
    nombre: "Baby showers",
    subtitulo: "Ternura editorial sin clichés recargados",
    descripcion:
      "Paletas orgánicas y luminosas con lista de obsequios sugeridos, bienvenida y mapa del encuentro.",
    acentoColor: "#D9D5E9",
    imagen: "/images/demo/stationery-detail.jpg",
    imagenAlt: "Arreglo floral suave en tonos crema y luz cálida",
    modulosClave: ["Lista de deseos", "Bienvenida", "Ubicación", "RSVP rápido"],
    estilosDisponibles: [
      {
        slug: "botanico-suave",
        nombre: "Botánico Suave",
        descripcion: "Flores silvestres, tonos neutros cálidos y verde salvia.",
        paletaReferencia: ["#FAF7F2", "#A6AA91", "#D8A6AC"],
      },
      {
        slug: "nubes-y-estrellas",
        nombre: "Nubes y Estrellas",
        descripcion:
          "Ilustraciones suaves en azul hielo, lavanda y blanco perlado.",
        paletaReferencia: ["#FBFBFD", "#D9D5E9", "#DCE7F2"],
      },
      {
        slug: "lino-minimalista",
        nombre: "Lino Minimalista",
        descripcion: "Textura natural, tipografía suave y lectura clara.",
        paletaReferencia: ["#F8F5F0", "#E7DED2", "#B99A78"],
      },
      {
        slug: "acuarela",
        nombre: "Acuarela",
        descripcion: "Manchas delicadas en rosa antiguo o celeste polvo.",
        paletaReferencia: ["#FDF6F7", "#D8A6AC", "#DCE7F2"],
      },
    ],
  },
  {
    id: "cat-aniversarios",
    indice: "07",
    slug: "aniversarios",
    nombre: "Aniversarios",
    subtitulo: "Bodas de plata, oro y capítulos memorables",
    descripcion:
      "Línea del tiempo de recuerdos, renovación de votos y cena conmemorativa familiar.",
    acentoColor: "#B99A78",
    imagen: "/images/demo/wedding-editorial.jpg",
    imagenAlt: "Cena de aniversario a la luz de las velas",
    modulosClave: [
      "Línea del tiempo",
      "Galería homenaje",
      "Itinerario",
      "Asistencia",
    ],
    estilosDisponibles: [
      {
        slug: "clasico-dorado",
        nombre: "Clásico Dorado",
        descripcion: "Elegancia tradicional para bodas de plata y oro.",
        paletaReferencia: ["#FAF7F2", "#CFA458", "#292522"],
      },
      {
        slug: "editorial-fotografico",
        nombre: "Editorial Fotográfico",
        descripcion: "Recorrido visual por décadas en maquetación de revista.",
        paletaReferencia: ["#FFFFFF", "#141414", "#D8D2C9"],
      },
      {
        slug: "romantico",
        nombre: "Romántico",
        descripcion: "Tonos cálidos, flores suaves y mensajes familiares.",
        paletaReferencia: ["#FDF6F7", "#D8A6AC", "#B99A78"],
      },
      {
        slug: "gala",
        nombre: "Gala",
        descripcion: "Recepción nocturna formal con dress code y programa.",
        paletaReferencia: ["#101A18", "#CFA458", "#F5EFE6"],
      },
    ],
  },
  {
    id: "cat-empresariales",
    indice: "08",
    slug: "empresariales",
    nombre: "Eventos empresariales",
    subtitulo: "Lanzamientos, galas y encuentros ejecutivos",
    descripcion:
      "Identidad institucional alineada a marca, agenda por bloques, registro de invitados y acceso directo.",
    acentoColor: "#292522",
    imagen: "/images/demo/celebration-gala.jpg",
    imagenAlt: "Ambiente sobrio para gala empresarial",
    modulosClave: [
      "Agenda ejecutiva",
      "Branding sobrio",
      "Mapa acceso",
      "Registro",
    ],
    estilosDisponibles: [
      {
        slug: "corporativo-sobrio",
        nombre: "Corporativo Sobrio",
        descripcion:
          "Jerarquía técnica clara para congresos, cenas y lanzamientos.",
        paletaReferencia: ["#FFFFFF", "#17223B", "#8E877F"],
      },
      {
        slug: "gala-ejecutiva",
        nombre: "Gala Ejecutiva",
        descripcion:
          "Estética nocturna de premiación y cena anual corporativa.",
        paletaReferencia: ["#110E10", "#D4B06E", "#F7F2EC"],
      },
      {
        slug: "moderno-arquitectonico",
        nombre: "Moderno Arquitectónico",
        descripcion:
          "Grillas asimétricas limpias con fotografía institucional.",
        paletaReferencia: ["#F8F5F0", "#292522", "#B99A78"],
      },
    ],
  },
  {
    id: "cat-especiales",
    indice: "09",
    slug: "celebraciones-especiales",
    nombre: "Celebraciones especiales",
    subtitulo: "Pedidas de mano, cenas privadas y eventos a medida",
    descripcion:
      "Diseños adaptables para celebraciones singulares que requieren una narrativa propia.",
    acentoColor: "#641F32",
    imagen: "/images/demo/xv-hero.jpg",
    imagenAlt: "Escenario arquitectónico cálido para celebración especial",
    modulosClave: ["Narrativa flexible", "Galería", "Música opcional", "RSVP"],
    estilosDisponibles: [
      {
        slug: "editorial-contemporaneo",
        nombre: "Editorial Contemporáneo",
        descripcion: "Titulares limpios y fotografía protagónica adaptable.",
        paletaReferencia: ["#FFFFFF", "#292522", "#E7DED2"],
      },
      {
        slug: "noche-de-gala",
        nombre: "Noche de Gala",
        descripcion: "Tonos oscuros, velas y atmósfera exclusiva.",
        paletaReferencia: ["#141012", "#641F32", "#B99A78"],
      },
      {
        slug: "floral",
        nombre: "Floral",
        descripcion: "Delicadeza botánica para cenas en jardín y pedidas.",
        paletaReferencia: ["#FDF6F7", "#C97A88", "#6B7F6E"],
      },
      {
        slug: "fantasia",
        nombre: "Fantasía",
        descripcion: "Capas luminosas y detalles estelares.",
        paletaReferencia: ["#191830", "#C8BEE8", "#F8F7FC"],
      },
    ],
  },
];
