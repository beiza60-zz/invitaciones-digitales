import type { InvitationContentData } from "@/types/domain";

/**
 * Datos de demostración ficticios desacoplados de la estructura visual.
 * Incluye ubicación para Google Maps y Waze, secciones configurables y
 * mensaje final de agradecimiento.
 */
export const DEMO_INVITATIONS_BY_SLUG: Record<string, InvitationContentData> = {
  "rose-ceremony": {
    slug: "rose-ceremony",
    productoSlug: "rose-ceremony",
    coleccionSlug: "romantic-atelier",
    eventoSlug: "quinceaneros",
    estiloNombre: "Floral",
    arquitectura: "satin-envelope-ceremony",
    seccionesVisibles: [
      "portada",
      "protagonista",
      "mensaje",
      "familiares",
      "calendario",
      "cuenta_regresiva",
      "itinerario",
      "ubicacion",
      "vestimenta",
      "galeria",
      "musica",
      "rsvp",
      "agradecimiento",
    ],
    etiquetaSuperior: "XV Años · Estilo Floral",
    tituloPrincipal: "Valentina Mendoza",
    subtituloProtagonista: "Mis Quince Años",
    monograma: "V",
    citaDedicatoria:
      "Hay noches que florecen una sola vez en la vida y merecen guardarse para siempre junto a quienes amamos.",
    anfitriones: {
      etiqueta: "Con la bendición de mis padres",
      nombres: ["Rodrigo Mendoza", "Carolina Quiroga"],
    },
    padrinos: {
      etiqueta: "Mis padrinos de honor",
      nombres: ["Javier Quiroga", "Andrea Paz"],
    },
    fechaIso: "2027-06-19T19:00:00-04:00",
    fechaLegible: "Sábado, 19 de Junio · 2027",
    horaPrincipal: "19:00 hrs",
    itinerario: [
      {
        hora: "18:30 hrs",
        titulo: "Misa de Acción de Gracias",
        lugar: "Capilla San Miguel Arcángel",
        detalle: "Zona Sur · Agradecemos puntualidad",
      },
      {
        hora: "20:00 hrs",
        titulo: "Cóctel en el Jardín de Rosas",
        lugar: "Quinta Los Laureles",
        detalle: "Cuarteto de cuerdas & recepción",
      },
      {
        hora: "21:15 hrs",
        titulo: "Vals & Cena de Gala",
        lugar: "Salón Orangerie · Quinta Los Laureles",
        detalle: "Brindis y celebración",
      },
    ],
    ubicacion: {
      recinto: "Quinta Los Laureles · Jardín & Salón",
      direccion: "Av. Costanera 480, Zona Sur",
      ciudad: "La Paz, Bolivia (Demo)",
      referencia: "Ingreso principal por portón sur · Valet parking disponible",
      mapsUrl: "https://maps.google.com/?q=La+Paz+Bolivia",
      wazeUrl: "https://waze.com/ul?q=La+Paz+Bolivia",
    },
    vestimenta: {
      etiqueta: "Formal · Jardín Floral",
      indicacion:
        "Sugerimos tonos suaves en rosa antiguo, salvia o champagne. Reservamos el blanco y marfil para la quinceañera.",
      paletaSugerida: [
        { nombre: "Rosa Antiguo", hex: "#C97A88" },
        { nombre: "Salvia", hex: "#6B7F6E" },
        { nombre: "Champagne", hex: "#B99A78" },
        { nombre: "Borgoña", hex: "#4E1E2B" },
      ],
    },
    fotografias: {
      portada: {
        id: "val-portada",
        tipo: "image",
        src: "/images/demo/xv-hero.jpg",
        alt: "Retrato editorial de Valentina Mendoza",
      },
      secundaria: {
        id: "val-sec",
        tipo: "image",
        src: "/images/demo/stationery-detail.jpg",
        alt: "Detalles florales del jardín",
      },
      galeria: [
        {
          id: "val-g1",
          tipo: "image",
          src: "/images/demo/xv-hero.jpg",
          alt: "Retrato en terraza",
        },
        {
          id: "val-g2",
          tipo: "image",
          src: "/images/demo/stationery-detail.jpg",
          alt: "Rosas de jardín",
        },
        {
          id: "val-g3",
          tipo: "image",
          src: "/images/demo/wedding-editorial.jpg",
          alt: "Mesa iluminada",
        },
      ],
    },
    audioOpcional: {
      tituloPista: "Vals de las Flores (Instrumental)",
      interprete: "Cuarteto de Cuerdas",
    },
    agradecimientoFinal: {
      titulo: "Gracias por ser parte de mi historia",
      mensaje:
        "Tu presencia y tu cariño harán de esta noche un recuerdo eterno para mí y mi familia.",
      firma: "Con cariño, Valentina",
    },
    rsvpConfig: {
      fechaLimiteTexto: "Confirmar hasta el 5 de junio de 2027",
      maxPasesEjemplo: 4,
      permitirNotaCancion: true,
    },
  },

  "xv-maria": {
    slug: "xv-maria",
    productoSlug: "rose-ceremony",
    coleccionSlug: "romantic-atelier",
    eventoSlug: "quinceaneros",
    estiloNombre: "Floral",
    arquitectura: "satin-envelope-ceremony",
    seccionesVisibles: [
      "portada",
      "protagonista",
      "mensaje",
      "familiares",
      "calendario",
      "cuenta_regresiva",
      "itinerario",
      "ubicacion",
      "vestimenta",
      "galeria",
      "musica",
      "rsvp",
      "agradecimiento",
    ],
    etiquetaSuperior: "Invitación Digital · XV Años",
    tituloPrincipal: "María José Rojas",
    subtituloProtagonista: "Mis Quince Años",
    monograma: "M",
    citaDedicatoria:
      "Comienzo una nueva etapa rodeada del amor de mi familia y de quienes hacen inolvidable cada capítulo.",
    anfitriones: {
      etiqueta: "Mis amados padres",
      nombres: ["Fernando Rojas", "Claudia Suárez"],
    },
    padrinos: {
      etiqueta: "Mis padrinos",
      nombres: ["Mauricio Suárez", "Valeria Torrico"],
    },
    fechaIso: "2027-08-14T19:30:00-04:00",
    fechaLegible: "Sábado, 14 de Agosto · 2027",
    horaPrincipal: "19:30 hrs",
    itinerario: [
      {
        hora: "18:30 hrs",
        titulo: "Ceremonia Religiosa",
        lugar: "Iglesia La Recoleta",
        detalle: "Agradecimiento en familia",
      },
      {
        hora: "20:00 hrs",
        titulo: "Recepción y Cóctel",
        lugar: "Hacienda Las Palmas",
        detalle: "Equipetrol Norte · Jardín central",
      },
      {
        hora: "21:30 hrs",
        titulo: "Vals y Fiesta",
        lugar: "Salón Principal · Hacienda Las Palmas",
        detalle: "Cena de gala y música hasta el amanecer",
      },
    ],
    ubicacion: {
      recinto: "Hacienda Las Palmas",
      direccion: "Av. San Martín 920, Equipetrol",
      ciudad: "Santa Cruz de la Sierra, Bolivia (Demo)",
      referencia: "Estacionamiento privado en el recinto",
      mapsUrl: "https://maps.google.com/?q=Santa+Cruz+de+la+Sierra+Bolivia",
      wazeUrl: "https://waze.com/ul?q=Santa+Cruz+de+la+Sierra+Bolivia",
    },
    vestimenta: {
      etiqueta: "Etiqueta Formal · Noche de Jardín",
      indicacion:
        "Agradecemos asistir en vestimenta formal. Evitar tonos blancos reservados para la quinceañera.",
      paletaSugerida: [
        { nombre: "Rosa Antiguo", hex: "#C97A88" },
        { nombre: "Salvia", hex: "#6B7F6E" },
        { nombre: "Champagne", hex: "#B99A78" },
        { nombre: "Borgoña", hex: "#4E1E2B" },
      ],
    },
    fotografias: {
      portada: {
        id: "maria-portada",
        tipo: "image",
        src: "/images/demo/xv-hero.jpg",
        alt: "Retrato de María José Rojas",
      },
      secundaria: {
        id: "maria-sec",
        tipo: "image",
        src: "/images/demo/stationery-detail.jpg",
        alt: "Flores blancas",
      },
      galeria: [
        {
          id: "maria-g1",
          tipo: "image",
          src: "/images/demo/xv-hero.jpg",
          alt: "Sesión XV",
        },
        {
          id: "maria-g2",
          tipo: "image",
          src: "/images/demo/stationery-detail.jpg",
          alt: "Detalle jardín",
        },
        {
          id: "maria-g3",
          tipo: "image",
          src: "/images/demo/celebration-gala.jpg",
          alt: "Celebración",
        },
      ],
    },
    audioOpcional: {
      tituloPista: "Clair de Lune (Piano)",
      interprete: "Música ambiental sugerida",
    },
    agradecimientoFinal: {
      titulo: "Te esperamos con inmensa alegría",
      mensaje:
        "Será un honor celebrar juntos este momento tan especial en mi vida.",
      firma: "María José Rojas",
    },
    rsvpConfig: {
      fechaLimiteTexto: "Confirmar antes del 1 de agosto de 2027",
      maxPasesEjemplo: 5,
      permitirNotaCancion: true,
    },
  },

  "opal-princess": {
    slug: "opal-princess",
    productoSlug: "opal-princess",
    coleccionSlug: "pearl-dreams",
    eventoSlug: "quinceaneros",
    estiloNombre: "Princesa de cuento",
    arquitectura: "iridescent-glass-veil",
    seccionesVisibles: [
      "portada",
      "protagonista",
      "mensaje",
      "familiares",
      "calendario",
      "cuenta_regresiva",
      "itinerario",
      "ubicacion",
      "vestimenta",
      "galeria",
      "musica",
      "rsvp",
      "agradecimiento",
    ],
    etiquetaSuperior: "XV Años · Princesa de Cuento",
    tituloPrincipal: "Oriana Velasco",
    subtituloProtagonista: "Una Noche de Cuento · XV",
    monograma: "O",
    citaDedicatoria:
      "Los sueños más hermosos comienzan cuando las luces del palacio se encienden junto a quienes amas.",
    anfitriones: {
      etiqueta: "Sus Reyes y Padres",
      nombres: ["Gabriel Velasco", "Natalia Laredo"],
    },
    padrinos: {
      etiqueta: "Corte y Padrinos de Honor",
      nombres: ["Diego Laredo", "Mariana Siles"],
    },
    fechaIso: "2027-12-04T19:00:00-04:00",
    fechaLegible: "Sábado, 4 de Diciembre · 2027",
    horaPrincipal: "19:00 hrs",
    itinerario: [
      {
        hora: "19:00 hrs",
        titulo: "Recepción en los Jardines de Cristal",
        lugar: "Palacio Villa Aurora",
        detalle: "Bienvenida con luces cálidas y arpa",
      },
      {
        hora: "20:30 hrs",
        titulo: "Entrada Real & Vals",
        lugar: "Salón de los Espejos",
        detalle: "Brindis y ceremonia de corona",
      },
      {
        hora: "22:00 hrs",
        titulo: "Baile de Medianoche",
        lugar: "Gran Salón Nácar",
        detalle: "Cena de gala y música",
      },
    ],
    ubicacion: {
      recinto: "Villa Aurora · Salón de los Espejos",
      direccion: "Av. Urubó Norte Km 2",
      ciudad: "Santa Cruz de la Sierra, Bolivia (Demo)",
      referencia: "Pasando el puente principal, desvío a mano derecha",
      mapsUrl: "https://maps.google.com/?q=Urubo+Santa+Cruz+Bolivia",
      wazeUrl: "https://waze.com/ul?q=Urubo+Santa+Cruz+Bolivia",
    },
    vestimenta: {
      etiqueta: "Gala de Cuento / Formal",
      indicacion:
        "Tonos lila suave, azul cielo, plata o perla. Evitar blanco puro reservado para la quinceañera.",
      paletaSugerida: [
        { nombre: "Lila Real", hex: "#8D7AB8" },
        { nombre: "Azul Cielo", hex: "#B8CCE8" },
        { nombre: "Perla", hex: "#F4F6FC" },
        { nombre: "Pizarra", hex: "#4A4668" },
      ],
    },
    fotografias: {
      portada: {
        id: "op-portada",
        tipo: "image",
        src: "/images/demo/xv-hero.jpg",
        alt: "Oriana Velasco XV años Princesa de cuento",
      },
      secundaria: {
        id: "op-sec",
        tipo: "image",
        src: "/images/demo/stationery-detail.jpg",
        alt: "Detalles de cuento",
      },
      galeria: [
        {
          id: "op-g1",
          tipo: "image",
          src: "/images/demo/xv-hero.jpg",
          alt: "Retrato de princesa",
        },
        {
          id: "op-g2",
          tipo: "image",
          src: "/images/demo/stationery-detail.jpg",
          alt: "Flores claras",
        },
        {
          id: "op-g3",
          tipo: "image",
          src: "/images/demo/wedding-editorial.jpg",
          alt: "Salón iluminado",
        },
      ],
    },
    audioOpcional: {
      tituloPista: "Vals Encantado (Arpa & Piano)",
      interprete: "Edición instrumental",
    },
    agradecimientoFinal: {
      titulo: "Cada historia mágica necesita sus mejores invitados",
      mensaje:
        "Gracias por acompañarme en el inicio de este capítulo tan soñado.",
      firma: "Con cariño, Oriana",
    },
    rsvpConfig: {
      fechaLimiteTexto: "Confirmar antes del 20 de noviembre de 2027",
      maxPasesEjemplo: 3,
      permitirNotaCancion: true,
    },
  },

  "black-majesty": {
    slug: "black-majesty",
    productoSlug: "black-majesty",
    coleccionSlug: "royal-glamour",
    eventoSlug: "quinceaneros",
    estiloNombre: "Glamour",
    arquitectura: "velvet-cinema-reveal",
    seccionesVisibles: [
      "portada",
      "protagonista",
      "mensaje",
      "familiares",
      "calendario",
      "cuenta_regresiva",
      "itinerario",
      "ubicacion",
      "vestimenta",
      "galeria",
      "musica",
      "rsvp",
      "agradecimiento",
    ],
    etiquetaSuperior: "XV Años · Estilo Glamour",
    tituloPrincipal: "Isabella Delgadillo",
    subtituloProtagonista: "Noche de Gala · XV",
    monograma: "ID",
    citaDedicatoria:
      "Una velada bajo la luz de las velas para celebrar quince años de sueños, música y gratitud.",
    anfitriones: {
      etiqueta: "Anfitriones de la noche",
      nombres: ["Alberto Delgadillo", "Mónica Arandia"],
    },
    padrinos: {
      etiqueta: "Padrinos de honor",
      nombres: ["Enrique Arandia", "Paola Guzmán"],
    },
    fechaIso: "2027-10-09T20:00:00-04:00",
    fechaLegible: "Sábado, 9 de Octubre · 2027",
    horaPrincipal: "20:00 hrs",
    itinerario: [
      {
        hora: "20:00 hrs",
        titulo: "Alfombra de Bienvenida",
        lugar: "Foyer Real · Club Ejecutivo",
        detalle: "Fotografía de llegada y cóctel sin alcohol",
      },
      {
        hora: "21:00 hrs",
        titulo: "Entrada Imperial & Vals",
        lugar: "Gran Salón Borgoña",
        detalle: "Ceremonia de las quince velas",
      },
      {
        hora: "22:30 hrs",
        titulo: "Cena & Gala Nocturna",
        lugar: "Gran Salón Borgoña",
        detalle: "DJ set y celebración",
      },
    ],
    ubicacion: {
      recinto: "Gran Salón · Club Ejecutivo",
      direccion: "Av. Ballivián 1420, Calacoto",
      ciudad: "La Paz, Bolivia (Demo)",
      referencia: "Acceso exclusivo por Lobby Principal",
      mapsUrl: "https://maps.google.com/?q=Calacoto+La+Paz+Bolivia",
      wazeUrl: "https://waze.com/ul?q=Calacoto+La+Paz+Bolivia",
    },
    vestimenta: {
      etiqueta: "Black Tie / Gala Rigurosa",
      indicacion:
        "Vestido largo para damas y traje oscuro para caballeros. Tonos negros, borgoña o metálicos.",
      paletaSugerida: [
        { nombre: "Negro Gala", hex: "#110E10" },
        { nombre: "Borgoña", hex: "#641F32" },
        { nombre: "Champagne", hex: "#D4B06E" },
        { nombre: "Marfil", hex: "#F7F2EC" },
      ],
    },
    fotografias: {
      portada: {
        id: "bm-portada",
        tipo: "image",
        src: "/images/demo/celebration-gala.jpg",
        alt: "Gala nocturna Isabella Delgadillo",
      },
      secundaria: {
        id: "bm-sec",
        tipo: "image",
        src: "/images/demo/xv-hero.jpg",
        alt: "Retrato de Isabella",
      },
      galeria: [
        {
          id: "bm-g1",
          tipo: "image",
          src: "/images/demo/celebration-gala.jpg",
          alt: "Velas y cristal",
        },
        {
          id: "bm-g2",
          tipo: "image",
          src: "/images/demo/xv-hero.jpg",
          alt: "Retrato editorial",
        },
        {
          id: "bm-g3",
          tipo: "image",
          src: "/images/demo/wedding-editorial.jpg",
          alt: "Banquete de gala",
        },
      ],
    },
    audioOpcional: {
      tituloPista: "Nocturne Op. 9 No. 2",
      interprete: "Orquesta de Cámara",
    },
    agradecimientoFinal: {
      titulo: "Brindemos por una noche inolvidable",
      mensaje:
        "Será un privilegio contar con tu presencia en esta gala especial.",
      firma: "Isabella Delgadillo",
    },
    rsvpConfig: {
      fechaLimiteTexto: "Confirmar antes del 25 de septiembre de 2027",
      maxPasesEjemplo: 4,
      permitirNotaCancion: true,
    },
  },

  "pearl-bow": {
    slug: "pearl-bow",
    productoSlug: "pearl-bow",
    coleccionSlug: "romantic-atelier",
    eventoSlug: "matrimonios",
    estiloNombre: "Romántico",
    arquitectura: "pearl-ribbon-split",
    seccionesVisibles: [
      "portada",
      "protagonista",
      "mensaje",
      "familiares",
      "calendario",
      "cuenta_regresiva",
      "itinerario",
      "ubicacion",
      "vestimenta",
      "galeria",
      "rsvp",
      "agradecimiento",
    ],
    etiquetaSuperior: "Matrimonio · Estilo Romántico",
    tituloPrincipal: "Camila & Mateo",
    subtituloProtagonista: "Nos casamos",
    monograma: "C & M",
    citaDedicatoria:
      "Elegimos caminar juntos con la certeza de que los mejores días siempre se celebran mejor en compañía.",
    anfitriones: {
      etiqueta: "Con la bendición de nuestras familias",
      nombres: ["Familia Vargas", "Familia Salvatierra"],
    },
    fechaIso: "2027-09-18T17:00:00-04:00",
    fechaLegible: "Sábado, 18 de Septiembre · 2027",
    horaPrincipal: "17:00 hrs",
    itinerario: [
      {
        hora: "17:00 hrs",
        titulo: "Ceremonia Religiosa",
        lugar: "Templo San Pedro",
        detalle: "Ingreso de invitados desde las 16:30 hrs",
      },
      {
        hora: "18:45 hrs",
        titulo: "Brindis en el Claustro",
        lugar: "Finca El Mirador",
        detalle: "Mesa de quesos y música acústica",
      },
      {
        hora: "20:30 hrs",
        titulo: "Banquete & Baile",
        lugar: "Pabellón de Cristal · Finca El Mirador",
        detalle: "Primer baile y recepción nocturna",
      },
    ],
    ubicacion: {
      recinto: "Finca El Mirador · Valle Aranjuez",
      direccion: "Camino a Aranjuez Km 4",
      ciudad: "Cochabamba, Bolivia (Demo)",
      referencia: "Transporte sugerido desde Plaza Principal",
      mapsUrl: "https://maps.google.com/?q=Cochabamba+Bolivia",
      wazeUrl: "https://waze.com/ul?q=Cochabamba+Bolivia",
    },
    vestimenta: {
      etiqueta: "Formal Campestre · Lino & Etiqueta",
      indicacion:
        "Sugerimos calzado cómodo para jardín y tonos tierra, eucalipto o arena.",
      paletaSugerida: [
        { nombre: "Alabastro", hex: "#FAF7F2" },
        { nombre: "Eucalipto", hex: "#73826D" },
        { nombre: "Champagne", hex: "#B99A78" },
        { nombre: "Espresso", hex: "#2D2724" },
      ],
    },
    fotografias: {
      portada: {
        id: "pb-portada",
        tipo: "image",
        src: "/images/demo/wedding-editorial.jpg",
        alt: "Banquete nupcial Camila y Mateo",
      },
      secundaria: {
        id: "pb-sec",
        tipo: "image",
        src: "/images/demo/stationery-detail.jpg",
        alt: "Flores blancas nupciales",
      },
      galeria: [
        {
          id: "pb-g1",
          tipo: "image",
          src: "/images/demo/wedding-editorial.jpg",
          alt: "Mesa imperial",
        },
        {
          id: "pb-g2",
          tipo: "image",
          src: "/images/demo/stationery-detail.jpg",
          alt: "Rosas de jardín",
        },
        {
          id: "pb-g3",
          tipo: "image",
          src: "/images/demo/celebration-gala.jpg",
          alt: "Brindis nupcial",
        },
      ],
    },
    seccionesOpcionales: {
      mesaRegalosNota:
        "Nuestro mejor regalo es tu presencia; contamos con lluvia de sobres en recepción.",
      hospedajeNota:
        "Tarifa preferencial en Hotel Casa Blanca mencionando Boda Vargas-Salvatierra.",
    },
    agradecimientoFinal: {
      titulo: "Gracias por acompañarnos en nuestro sí",
      mensaje:
        "Nada nos hace más felices que compartir el inicio de nuestra vida juntos contigo.",
      firma: "Camila & Mateo",
    },
    rsvpConfig: {
      fechaLimiteTexto: "Confirmar hasta el 30 de agosto de 2027",
      maxPasesEjemplo: 2,
      permitirNotaCancion: true,
    },
  },

  "golden-evening": {
    slug: "golden-evening",
    productoSlug: "golden-evening",
    coleccionSlug: "royal-glamour",
    eventoSlug: "matrimonios",
    estiloNombre: "Royal",
    arquitectura: "crest-monogram-gate",
    seccionesVisibles: [
      "portada",
      "protagonista",
      "mensaje",
      "familiares",
      "calendario",
      "cuenta_regresiva",
      "itinerario",
      "ubicacion",
      "vestimenta",
      "galeria",
      "rsvp",
      "agradecimiento",
    ],
    etiquetaSuperior: "Matrimonio · Estilo Royal",
    tituloPrincipal: "Luciana & Sebastián",
    subtituloProtagonista: "Enlace Matrimonial",
    monograma: "L · S",
    citaDedicatoria:
      "Bajo la cálida luz de una noche eterna, unimos nuestras vidas frente a quienes más queremos.",
    anfitriones: {
      etiqueta: "Con la bendición de nuestros padres",
      nombres: ["Familia Antelo", "Familia Rivera"],
    },
    fechaIso: "2027-11-20T18:30:00-04:00",
    fechaLegible: "Sábado, 20 de Noviembre · 2027",
    horaPrincipal: "18:30 hrs",
    itinerario: [
      {
        hora: "18:30 hrs",
        titulo: "Ceremonia Religiosa",
        lugar: "Catedral Metropolitana",
        detalle: "Coro sinfónico de bienvenida",
      },
      {
        hora: "20:15 hrs",
        titulo: "Recepción de Gala",
        lugar: "Salón Real · Hotel Los Tajibos",
        detalle: "Brindis de honor y banquete",
      },
    ],
    ubicacion: {
      recinto: "Salón Real · Hotel Los Tajibos",
      direccion: "Av. San Martín 455",
      ciudad: "Santa Cruz de la Sierra, Bolivia (Demo)",
      referencia: "Ingreso por puerta principal del centro de convenciones",
      mapsUrl: "https://maps.google.com/?q=Santa+Cruz+Bolivia",
      wazeUrl: "https://waze.com/ul?q=Santa+Cruz+Bolivia",
    },
    vestimenta: {
      etiqueta: "Etiqueta Rigurosa",
      indicacion:
        "Vestido largo y traje oscuro. Sugerimos paleta nocturna en esmeralda profundo, ciruela u oro bruñido.",
      paletaSugerida: [
        { nombre: "Esmeralda Nocturno", hex: "#101A18" },
        { nombre: "Ciruela", hex: "#4B1D30" },
        { nombre: "Oro Bruñido", hex: "#CFA458" },
        { nombre: "Crema", hex: "#F5EFE6" },
      ],
    },
    fotografias: {
      portada: {
        id: "ge-portada",
        tipo: "image",
        src: "/images/demo/wedding-editorial.jpg",
        alt: "Mesa imperial Golden Evening",
      },
      secundaria: {
        id: "ge-sec",
        tipo: "image",
        src: "/images/demo/celebration-gala.jpg",
        alt: "Copas de cristal y velas",
      },
      galeria: [
        {
          id: "ge-g1",
          tipo: "image",
          src: "/images/demo/wedding-editorial.jpg",
          alt: "Claustro iluminado",
        },
        {
          id: "ge-g2",
          tipo: "image",
          src: "/images/demo/celebration-gala.jpg",
          alt: "Brindis nocturno",
        },
      ],
    },
    agradecimientoFinal: {
      titulo: "Con profunda gratitud",
      mensaje: "Agradecemos acompañarnos en esta noche solemne y feliz.",
      firma: "Luciana & Sebastián",
    },
    rsvpConfig: {
      fechaLimiteTexto: "Confirmar hasta el 5 de noviembre de 2027",
      maxPasesEjemplo: 2,
      permitirNotaCancion: false,
    },
  },

  "the-editorial-bride": {
    slug: "the-editorial-bride",
    productoSlug: "the-editorial-bride",
    coleccionSlug: "editorial-muse",
    eventoSlug: "matrimonios",
    estiloNombre: "Editorial",
    arquitectura: "asymmetric-lookbook",
    seccionesVisibles: [
      "portada",
      "protagonista",
      "mensaje",
      "familiares",
      "calendario",
      "cuenta_regresiva",
      "itinerario",
      "ubicacion",
      "vestimenta",
      "galeria",
      "rsvp",
      "agradecimiento",
    ],
    etiquetaSuperior: "Matrimonio · Estilo Editorial",
    tituloPrincipal: "Antonella & Nicolás",
    subtituloProtagonista: "The Wedding Edition",
    edicionNumero: "27",
    monograma: "A+N",
    citaDedicatoria:
      "Dos miradas, una arquitectura compartida y la alegría de reunir a nuestra gente en una tarde inolvidable.",
    anfitriones: {
      etiqueta: "Celebran junto a sus familias",
      nombres: ["Familia Zegarra", "Familia Justiniano"],
    },
    fechaIso: "2027-05-15T16:30:00-04:00",
    fechaLegible: "Sábado, 15 de Mayo · 2027",
    horaPrincipal: "16:30 hrs",
    itinerario: [
      {
        hora: "16:30 hrs",
        titulo: "Ceremonia Civil al Aire Libre",
        lugar: "Galería del Museo Contemporáneo",
        detalle: "Patio de piedra central",
      },
      {
        hora: "18:30 hrs",
        titulo: "Cena Editorial",
        lugar: "Pabellón Blanco",
        detalle: "Menú de cuatro tiempos",
      },
    ],
    ubicacion: {
      recinto: "Pabellón del Patio Blanco",
      direccion: "Av. América Oeste 1100",
      ciudad: "Cochabamba, Bolivia (Demo)",
      referencia: "Ingreso peatonal por galería de arcos",
      mapsUrl: "https://maps.google.com/?q=Cochabamba+Bolivia",
      wazeUrl: "https://waze.com/ul?q=Cochabamba+Bolivia",
    },
    vestimenta: {
      etiqueta: "Black & Neutral Editorial",
      indicacion: "Siluetas sobrias en negro, blanco galería o piedra cálida.",
      paletaSugerida: [
        { nombre: "Blanco", hex: "#FFFFFF" },
        { nombre: "Piedra", hex: "#D8D2C9" },
        { nombre: "Tinta", hex: "#141414" },
      ],
    },
    fotografias: {
      portada: {
        id: "teb-portada",
        tipo: "image",
        src: "/images/demo/xv-hero.jpg",
        alt: "Retrato editorial nupcial",
      },
      secundaria: {
        id: "teb-sec",
        tipo: "image",
        src: "/images/demo/wedding-editorial.jpg",
        alt: "Banquete minimalista",
      },
      galeria: [
        {
          id: "teb-g1",
          tipo: "image",
          src: "/images/demo/xv-hero.jpg",
          alt: "Lookbook 01",
        },
        {
          id: "teb-g2",
          tipo: "image",
          src: "/images/demo/wedding-editorial.jpg",
          alt: "Lookbook 02",
        },
      ],
    },
    agradecimientoFinal: {
      titulo: "Colofón",
      mensaje: "Gracias por formar parte de nuestra edición más personal.",
      firma: "Antonella & Nicolás",
    },
    rsvpConfig: {
      fechaLimiteTexto: "Confirmar antes del 1 de mayo de 2027",
      maxPasesEjemplo: 2,
      permitirNotaCancion: true,
    },
  },

  "the-birthday-issue": {
    slug: "the-birthday-issue",
    productoSlug: "the-birthday-issue",
    coleccionSlug: "editorial-muse",
    eventoSlug: "cumpleanos",
    estiloNombre: "Editorial",
    arquitectura: "magazine-issue-cover",
    // Omite 'familiares' y 'musica' para demostrar secciones configurables según el tipo de evento
    seccionesVisibles: [
      "portada",
      "protagonista",
      "mensaje",
      "calendario",
      "cuenta_regresiva",
      "itinerario",
      "ubicacion",
      "vestimenta",
      "galeria",
      "rsvp",
      "agradecimiento",
    ],
    etiquetaSuperior: "Cumpleaños · Edición N.º 30",
    tituloPrincipal: "Sofía Arteaga",
    subtituloProtagonista: "The Thirty Issue",
    edicionNumero: "30",
    monograma: "NO.30",
    citaDedicatoria:
      "Treinta capítulos vividos con intensidad merecen una edición especial rodeada de música, vino y amigos.",
    fechaIso: "2027-07-24T20:30:00-04:00",
    fechaLegible: "Sábado, 24 de Julio · 2027",
    horaPrincipal: "20:30 hrs",
    itinerario: [
      {
        hora: "20:30 hrs",
        titulo: "Aperitivo & Vinilos",
        lugar: "Terraza Rooftop Atelier",
        detalle: "Barra de autor y bocados de estación",
      },
      {
        hora: "22:00 hrs",
        titulo: "Cena & Brindis Edición XXX",
        lugar: "Salón Principal",
        detalle: "Discursos breves y música en vivo",
      },
    ],
    ubicacion: {
      recinto: "Atelier Rooftop · Sopocachi",
      direccion: "Calle Rosendo Gutiérrez 610",
      ciudad: "La Paz, Bolivia (Demo)",
      referencia: "Ascensor directo al piso 9",
      mapsUrl: "https://maps.google.com/?q=Sopocachi+La+Paz+Bolivia",
      wazeUrl: "https://waze.com/ul?q=Sopocachi+La+Paz+Bolivia",
    },
    vestimenta: {
      etiqueta: "Editorial Chic · Cobalto & Terracota",
      indicacion: "Azul marino, negro, blanco nítido o acentos terracota.",
      paletaSugerida: [
        { nombre: "Cobalto", hex: "#17223B" },
        { nombre: "Papel", hex: "#F9F8F5" },
        { nombre: "Terracota", hex: "#C05A46" },
        { nombre: "Carbón", hex: "#1E1E1E" },
      ],
    },
    fotografias: {
      portada: {
        id: "tbi-portada",
        tipo: "image",
        src: "/images/demo/celebration-gala.jpg",
        alt: "Portada de revista The Birthday Issue",
      },
      secundaria: {
        id: "tbi-sec",
        tipo: "image",
        src: "/images/demo/stationery-detail.jpg",
        alt: "Detalle minimalista",
      },
      galeria: [
        {
          id: "tbi-g1",
          tipo: "image",
          src: "/images/demo/celebration-gala.jpg",
          alt: "Edición nocturna",
        },
        {
          id: "tbi-g2",
          tipo: "image",
          src: "/images/demo/wedding-editorial.jpg",
          alt: "Mesa larga de amigos",
        },
      ],
    },
    agradecimientoFinal: {
      titulo: "Nos vemos en la terraza",
      mensaje:
        "Trae tu mejor energía y una canción para la playlist de la noche.",
      firma: "Sofía Arteaga",
    },
    rsvpConfig: {
      fechaLimiteTexto: "Confirmar hasta el 15 de julio de 2027",
      maxPasesEjemplo: 2,
      permitirNotaCancion: true,
    },
  },

  "starlight-celebration": {
    slug: "starlight-celebration",
    productoSlug: "starlight-celebration",
    coleccionSlug: "pearl-dreams",
    eventoSlug: "cumpleanos",
    estiloNombre: "Fantasía",
    arquitectura: "celestial-halo-frames",
    seccionesVisibles: [
      "portada",
      "protagonista",
      "mensaje",
      "calendario",
      "cuenta_regresiva",
      "itinerario",
      "ubicacion",
      "vestimenta",
      "galeria",
      "musica",
      "rsvp",
      "agradecimiento",
    ],
    etiquetaSuperior: "Cumpleaños · Estilo Fantasía",
    tituloPrincipal: "Renata Dorado",
    subtituloProtagonista: "Under the Starlight · 25",
    monograma: "R · 25",
    citaDedicatoria:
      "Un brindis bajo cielo abierto para celebrar veinticinco vueltas al sol con luz propia.",
    fechaIso: "2027-09-04T20:00:00-04:00",
    fechaLegible: "Sábado, 4 de Septiembre · 2027",
    horaPrincipal: "20:00 hrs",
    itinerario: [
      {
        hora: "20:00 hrs",
        titulo: "Cóctel Estelar",
        lugar: "Terraza Mirador Celeste",
        detalle: "Recepción y fotografía",
      },
      {
        hora: "21:30 hrs",
        titulo: "Brindis & Música",
        lugar: "Deck de Cristal",
        detalle: "Selección acústica y electrónica suave",
      },
    ],
    ubicacion: {
      recinto: "Terraza Mirador Celeste",
      direccion: "Av. Montenegro 840",
      ciudad: "La Paz, Bolivia (Demo)",
      referencia: "Ingreso lateral con lista de confirmación",
      mapsUrl: "https://maps.google.com/?q=San+Miguel+La+Paz+Bolivia",
      wazeUrl: "https://waze.com/ul?q=San+Miguel+La+Paz+Bolivia",
    },
    vestimenta: {
      etiqueta: "Cóctel Crepuscular",
      indicacion: "Lavanda iridiscente, plata, rosa estelar o azul noche.",
      paletaSugerida: [
        { nombre: "Índigo", hex: "#191830" },
        { nombre: "Lavanda", hex: "#C8BEE8" },
        { nombre: "Rosa Estelar", hex: "#E8B7C8" },
        { nombre: "Luz Lunar", hex: "#F8F7FC" },
      ],
    },
    fotografias: {
      portada: {
        id: "sc-portada",
        tipo: "image",
        src: "/images/demo/stationery-detail.jpg",
        alt: "Starlight Celebration",
      },
      secundaria: {
        id: "sc-sec",
        tipo: "image",
        src: "/images/demo/celebration-gala.jpg",
        alt: "Brindis luminoso",
      },
      galeria: [
        {
          id: "sc-g1",
          tipo: "image",
          src: "/images/demo/stationery-detail.jpg",
          alt: "Rosas claras",
        },
        {
          id: "sc-g2",
          tipo: "image",
          src: "/images/demo/celebration-gala.jpg",
          alt: "Copas de brindis",
        },
      ],
    },
    audioOpcional: {
      tituloPista: "Starlight Ambient Mix",
      interprete: "Lounge Nocturno",
    },
    agradecimientoFinal: {
      titulo: "Gracias por iluminar mis 25",
      mensaje: "Brindemos juntos bajo las estrellas por todo lo que viene.",
      firma: "Renata Dorado",
    },
    rsvpConfig: {
      fechaLimiteTexto: "Confirmar hasta el 25 de agosto de 2027",
      maxPasesEjemplo: 2,
      permitirNotaCancion: true,
    },
  },

  "butterfly-dreams": {
    slug: "butterfly-dreams",
    productoSlug: "butterfly-dreams",
    coleccionSlug: "pearl-dreams",
    eventoSlug: "quinceaneros",
    estiloNombre: "Mariposas",
    arquitectura: "butterfly-dreams-editorial",
    seccionesVisibles: [
      "portada",
      "protagonista",
      "musica",
      "mensaje",
      "familiares",
      "calendario",
      "cuenta_regresiva",
      "ceremonia_recepcion",
      "itinerario",
      "vestimenta",
      "galeria",
      "sugerir_cancion",
      "mesa_regalos",
      "rsvp",
      "compartir_fotos",
      "agradecimiento",
    ],
    etiquetaSuperior: "Mis XV años",
    tituloPrincipal: "Camila Villarroel",
    subtituloProtagonista: "Butterfly Dreams · XV",
    monograma: "C · XV",
    citaDedicatoria:
      "Cada etapa guarda un instante irrepetible; hoy abro las alas para celebrar mis quince años junto a quienes iluminan mi camino.",
    anfitriones: {
      etiqueta: "Con el amor de mis padres",
      nombres: ["Marcelo Villarroel", "Paola Céspedes"],
    },
    padrinos: {
      etiqueta: "Mis padrinos de honor",
      nombres: ["Sergio Céspedes", "Lorena Miranda"],
    },
    fechaIso: "2027-09-25T19:00:00-04:00",
    fechaLegible: "Sábado, 25 de Septiembre · 2027",
    horaPrincipal: "19:00 hrs",
    ceremonia: {
      lugar: "Parroquia San Pedro de Aranjuez",
      direccion: "Av. Circunvalación Norte 310",
      hora: "18:30 hrs",
      mapsUrl: "https://maps.google.com/?q=Cochabamba+Bolivia",
      wazeUrl: "https://waze.com/ul?q=Cochabamba+Bolivia",
    },
    recepcion: {
      lugar: "Jardines de Villa Crisálida",
      direccion: "Av. América Oeste 1450",
      hora: "20:00 hrs",
      mapsUrl: "https://maps.google.com/?q=Cochabamba+Bolivia",
      wazeUrl: "https://waze.com/ul?q=Cochabamba+Bolivia",
    },
    itinerario: [
      {
        hora: "18:30 hrs",
        titulo: "Ceremonia de Acción de Gracias",
        lugar: "Parroquia San Pedro de Aranjuez",
        icono: "ceremonia",
      },
      {
        hora: "20:00 hrs",
        titulo: "Recepción en el Jardín",
        lugar: "Jardines de Villa Crisálida",
        icono: "recepcion",
      },
      {
        hora: "20:45 hrs",
        titulo: "Sesión de Fotografías",
        lugar: "Pérgola de Cristal",
        icono: "fotos",
      },
      {
        hora: "21:30 hrs",
        titulo: "Cena de Gala",
        lugar: "Salón Orquídea",
        icono: "cena",
      },
      {
        hora: "22:30 hrs",
        titulo: "Brindis & Vals Principal",
        lugar: "Salón Orquídea",
        icono: "brindis",
      },
      {
        hora: "23:15 hrs",
        titulo: "Apertura de Pista y Fiesta",
        lugar: "Pista Central",
        icono: "fiesta",
      },
      {
        hora: "03:00 hrs",
        titulo: "Cierre y Despedida",
        lugar: "Jardines de Villa Crisálida",
        icono: "cierre",
      },
    ],
    ubicacion: {
      recinto: "Jardines de Villa Crisálida",
      direccion: "Av. América Oeste 1450",
      ciudad: "Cochabamba, Bolivia (Demo)",
      referencia: "Estacionamiento privado disponible en puerta principal",
      mapsUrl: "https://maps.google.com/?q=Cochabamba+Bolivia",
      wazeUrl: "https://waze.com/ul?q=Cochabamba+Bolivia",
    },
    vestimenta: {
      etiqueta: "Formal elegante",
      indicacion:
        "Agradecemos vestir traje formal o vestido largo de cóctel. Sugerimos tonos neutros, perla, plata o morado profundo.",
      restricciones:
        "Reservamos el blanco puro y lila pastel para la quinceañera.",
      paletaSugerida: [
        { nombre: "Morado Profundo", hex: "#4A2559" },
        { nombre: "Malva", hex: "#9E708E" },
        { nombre: "Plata", hex: "#C8C5D0" },
        { nombre: "Champagne", hex: "#C9B89B" },
      ],
    },
    fotografias: {
      portada: {
        id: "bd-portada",
        tipo: "image",
        src: "/images/demo/xv-hero.jpg",
        alt: "Retrato de Camila Villarroel en sus XV años",
      },
      secundaria: {
        id: "bd-sec",
        tipo: "image",
        src: "/images/demo/stationery-detail.jpg",
        alt: "Detalles florales en marfil y luz suave",
      },
      cierre: {
        id: "bd-cierre",
        tipo: "image",
        src: "/images/demo/xv-hero.jpg",
        alt: "Camila Villarroel — Cierre XV años",
      },
      galeria: [
        {
          id: "bd-g1",
          tipo: "image",
          src: "/images/demo/xv-hero.jpg",
          alt: "Retrato en terraza clásica",
        },
        {
          id: "bd-g2",
          tipo: "image",
          src: "/images/demo/stationery-detail.jpg",
          alt: "Rosas blancas y detalles del jardín",
        },
        {
          id: "bd-g3",
          tipo: "image",
          src: "/images/demo/wedding-editorial.jpg",
          alt: "Salón preparado para la recepción",
        },
        {
          id: "bd-g4",
          tipo: "image",
          src: "/images/demo/celebration-gala.jpg",
          alt: "Copas de brindis y velas",
        },
      ],
    },
    audioOpcional: {
      tituloPista: "Noche de Mariposas (Vals Instrumental)",
      interprete: "Arpa & Celesta · Audio editable",
      portadaUrl: "/images/demo/stationery-detail.jpg",
      audioUrl: "/audio/butterfly-waltz-demo.wav",
    },
    mesaRegalos: {
      habilitada: true,
      mensajePrincipal:
        "Tu presencia es mi mejor regalo, pero si deseas tener un detalle especial conmigo, aquí encontrarás una opción para hacerlo.",
      mensajeModal:
        "Agradezco de corazón cada muestra de cariño en esta etapa tan especial de mi vida.",
      // Configurar qrImagenUrl o datosBancarios reales desde los datos de la invitación cuando corresponda
      qrImagenUrl: "",
      datosBancarios: undefined,
    },
    agradecimientoFinal: {
      titulo:
        "Gracias por ser parte de una noche que siempre vivirá en mi corazón",
      mensaje: "Tu compañía hace posible que este sueño brille con luz propia.",
      firma: "Camila Villarroel",
    },
    rsvpConfig: {
      fechaLimiteTexto:
        "Por favor confirma tu asistencia antes del 10 de septiembre de 2027",
      maxPasesEjemplo: 4,
      permitirNotaCancion: false,
    },
  },

  "princesa-tiana-bayou": {
    slug: "princesa-tiana-bayou",
    productoSlug: "princesa-tiana-bayou",
    coleccionSlug: "pearl-dreams",
    eventoSlug: "quinceaneros",
    estiloNombre: "Princesa de cuento",
    arquitectura: "tiana-bayou-princess",
    seccionesVisibles: [
      "portada",
      "protagonista",
      "musica",
      "mensaje",
      "familiares",
      "calendario",
      "cuenta_regresiva",
      "ceremonia_recepcion",
      "itinerario",
      "vestimenta",
      "galeria",
      "sugerir_cancion",
      "mesa_regalos",
      "rsvp",
      "compartir_fotos",
      "agradecimiento",
    ],
    etiquetaSuperior: "Mis XV años",
    tituloPrincipal: "Sofía Salvatierra",
    subtituloProtagonista: "Encanto del Bayou · XV",
    monograma: "S · XV",
    citaDedicatoria:
      "Los sueños se vuelven realidad cuando el corazón brilla con luz propia; hoy celebro mis quince años rodeada de magia y de quienes amo.",
    anfitriones: {
      etiqueta: "Con la bendición de mis padres",
      nombres: ["Diego Salvatierra", "Lucía Montoya"],
    },
    padrinos: {
      etiqueta: "Mis padrinos de honor",
      nombres: ["Gabriel Montoya", "Elena Quiroga"],
    },
    fechaIso: "2027-11-25T18:00:00-04:00",
    fechaLegible: "Jueves, 25 de Noviembre · 2027",
    horaPrincipal: "18:00 hrs",
    ceremonia: {
      lugar: "Parroquia San Andrés",
      direccion: "Av. Del Bosque Esmeralda 320",
      hora: "18:00 hrs",
      mapsUrl: "https://maps.google.com/?q=Cochabamba+Bolivia",
      wazeUrl: "https://waze.com/ul?q=Cochabamba+Bolivia",
    },
    recepcion: {
      lugar: "Quinta Magnolia del Bayou",
      direccion: "Av. Los Sauces 1450",
      hora: "19:30 hrs",
      mapsUrl: "https://maps.google.com/?q=Cochabamba+Bolivia",
      wazeUrl: "https://waze.com/ul?q=Cochabamba+Bolivia",
    },
    itinerario: [
      {
        hora: "18:00 hrs",
        titulo: "Misa de Acción de Gracias",
        lugar: "Parroquia San Andrés",
        icono: "ceremonia",
      },
      {
        hora: "19:30 hrs",
        titulo: "Entrada Real",
        lugar: "Quinta Magnolia del Bayou",
        icono: "recepcion",
      },
      {
        hora: "20:15 hrs",
        titulo: "Sesión de Retratos",
        lugar: "Estanque de los Nenúfares",
        icono: "fotos",
      },
      {
        hora: "21:00 hrs",
        titulo: "Vals de Mis XV",
        lugar: "Salón Dorado",
        icono: "brindis",
      },
      {
        hora: "21:45 hrs",
        titulo: "Cena de Gala",
        lugar: "Salón Dorado",
        icono: "cena",
      },
      {
        hora: "22:45 hrs",
        titulo: "Baile Real y Luciérnagas",
        lugar: "Pista Central",
        icono: "fiesta",
      },
      {
        hora: "02:30 hrs",
        titulo: "Cierre de la Velada",
        lugar: "Quinta Magnolia del Bayou",
        icono: "cierre",
      },
    ],
    ubicacion: {
      recinto: "Quinta Magnolia del Bayou",
      direccion: "Av. Los Sauces 1450",
      ciudad: "Cochabamba, Bolivia (Demo)",
      referencia: "Estacionamiento privado junto al jardín botánico",
      mapsUrl: "https://maps.google.com/?q=Cochabamba+Bolivia",
      wazeUrl: "https://waze.com/ul?q=Cochabamba+Bolivia",
    },
    vestimenta: {
      etiqueta: "Formal de gala",
      indicacion:
        "Te invitamos a lucir traje formal o vestido largo elegante. Sugerimos tonos champagne, marfil, rosa loto o verde bosque suave.",
      restricciones:
        "Reservamos el verde esmeralda principal y el marfil para la quinceañera.",
      paletaSugerida: [
        { nombre: "Verde Bosque", hex: "#183D30" },
        { nombre: "Esmeralda", hex: "#245B43" },
        { nombre: "Champagne", hex: "#C5A46D" },
        { nombre: "Marfil", hex: "#F5F0E5" },
        { nombre: "Rosa Loto", hex: "#D9B5A9" },
      ],
    },
    fotografias: {
      portada: {
        id: "tb-portada",
        tipo: "image",
        src: "/images/tiana/tiana-portrait.jpg",
        alt: "Retrato de Sofía Salvatierra en vestido verde esmeralda y dorado",
      },
      secundaria: {
        id: "tb-sec",
        tipo: "image",
        src: "/images/tiana/bayou-castle-emerald-lit.jpg",
        alt: "Castillo esmeralda iluminado y reflejo sobre el lago de lotos",
      },
      cierre: {
        id: "tb-cierre",
        tipo: "image",
        src: "/images/tiana/tiana-portrait.jpg",
        alt: "Sofía Salvatierra — Realeza del Bayou",
      },
      galeria: [
        {
          id: "tb-g1",
          tipo: "image",
          src: "/images/tiana/gallery-1-portrait.jpg",
          alt: "Vestido esmeralda y dorado en el invernadero real",
        },
        {
          id: "tb-g2",
          tipo: "image",
          src: "/images/tiana/gallery-2-castle.jpg",
          alt: "Palacio iluminado sobre el estanque de nenúfares",
        },
        {
          id: "tb-g3",
          tipo: "image",
          src: "/images/tiana/gallery-3-xv.jpg",
          alt: "Retrato de gala al atardecer en los jardines reales",
        },
        {
          id: "tb-g4",
          tipo: "image",
          src: "/images/tiana/gallery-4-bayou.jpg",
          alt: "Reflejos dorados y flores de loto bajo las luces del castillo",
        },
      ],
    },
    audioOpcional: {
      tituloPista: "Vals Encantado del Bayou",
      interprete: "Arpa & Celesta · Audio editable",
      portadaUrl: "/images/tiana/tiana-portrait.jpg",
      audioUrl: "/audio/tiana-bayou-waltz-demo.wav",
    },
    mesaRegalos: {
      habilitada: true,
      mensajePrincipal:
        "Tu presencia en esta noche mágica es mi mejor regalo; si deseas tener un detalle adicional conmigo, aquí tienes mi mesa de regalos.",
      mensajeModal:
        "Agradezco de corazón cada detalle y bendición para este nuevo capítulo.",
      qrImagenUrl: "",
      datosBancarios: undefined,
    },
    agradecimientoFinal: {
      titulo:
        "Cada estrella en el cielo del bayou guarda un deseo para compartirlo contigo",
      mensaje: "¡No puedo esperar para celebrar esta noche inolvidable!",
      firma: "Sofía Salvatierra",
    },
    rsvpConfig: {
      fechaLimiteTexto:
        "Por favor confirma tu asistencia antes del 5 de noviembre de 2027",
      maxPasesEjemplo: 4,
      permitirNotaCancion: false,
    },
  },
};

export function getDemoInvitationBySlug(
  slug: string,
): InvitationContentData | undefined {
  return DEMO_INVITATIONS_BY_SLUG[slug];
}
