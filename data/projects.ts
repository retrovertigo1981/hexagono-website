// ─────────────────────────────────────────────────────────────────────────────
// HEXAGONO 8 — Fuente de datos de proyectos
// Agrega, edita o elimina proyectos desde este archivo.
// El slug debe ser único — se usa como ruta: /work/[slug]
//
// CÓMO CAMBIAR LAS IMÁGENES
// Cada ProjectImage tiene `src: null` mientras no exista la captura real.
// Cuando tengas la imagen, guárdala en /public/images/work/[slug]/ y cambia
// `src` por la ruta, por ejemplo: '/images/work/aura-tcg-store/cover.webp'.
// Si `src` sigue en null, la web muestra un placeholder diseñado con el slot.
// ─────────────────────────────────────────────────────────────────────────────

export type ProjectStatus = 'En producción' | 'En desarrollo' | 'Completado'

export interface TechTag {
  name: string
  /** Color del dot indicador. Usa un hex o color CSS. */
  color: string
  /** Qué hace esa tecnología en el proyecto. Se muestra en el detalle. */
  role: string
}

export interface ProjectImage {
  /** Ruta relativa desde /public. null = placeholder visible. */
  src: string | null
  alt: string
  /** Etiqueta que aparece sobre la imagen o en el placeholder. */
  label: string
  /** Texto opcional bajo la imagen en la galería. */
  caption?: string
}

export interface ProjectMetric {
  value: string
  label: string
  note?: string
}

export interface ProjectDecision {
  title: string
  text: string
}

export interface ProjectTestimonial {
  quote: string
  author: string
  role: string
}

export interface BeforeAfter {
  before: string[]
  after: string[]
}

export interface Project {
  /** Identificador único — define la URL: /work/[slug] */
  slug: string

  // ── Orden y card ────────────────────────────────────
  order: number
  featured: boolean
  /** Ej: 'E-commerce · TCG' */
  type: string
  /** Nombre corto visible en la card */
  name: string
  /** Imagen de portada para la card y el preview */
  cover: ProjectImage

  // ── Hero de la página de detalle ───────────────────
  /** Título completo del proyecto, puede ser diferente a name */
  title: string
  /** Parte del título que se renderiza en color amber */
  titleAccent: string
  /** Categorías del hero, ej: 'E-commerce · TCG · Rengo' */
  category: string
  /** Titular de resultado. Es lo primero que se lee en la card. */
  outcome: string
  /** Bajada de una línea para la card y el hero. */
  summary: string
  /** Beneficio de negocio en una frase. */
  benefit: string

  // ── Metadatos del sidebar ───────────────────────────
  client: string
  city: string
  /** Ej: 'Rengo, VI' */
  location: string
  /** Ej: 'E-commerce' | 'Web corporativa' */
  projectType: string
  /** Ej: '8 semanas' — usa '[PLAZO]' si aún no está confirmado. */
  deliveryTime: string
  /** Ej: 'Sistemas a Medida' | 'Webs y Plataformas' */
  package: string
  year: string
  status: ProjectStatus

  // ── Contenido editorial ─────────────────────────────
  /** Párrafos de descripción. Cada string = un <p> */
  description: string[]
  /** Párrafo del problema */
  challenge: string
  /** Bullets del problema */
  challengePoints: string[]
  /** Párrafo introductorio de la solución */
  solution: string
  /** Tres decisiones concretas de la solución */
  decisions: ProjectDecision[]
  /** Frase de resultado */
  result: string
  /** Métricas o hechos de implementación */
  metrics: ProjectMetric[]
  /** Comparación antes / después */
  beforeAfter: BeforeAfter
  /** Lista de lo que quedó construido */
  scope: string[]

  // ── Imágenes ────────────────────────────────────────
  /** Imagen principal del mockup de browser */
  mainImage: ProjectImage
  /** Thumbnails del panel lateral (idealmente 3) */
  thumbnails: ProjectImage[]
  /** Galería inferior (idealmente 3) */
  gallery: ProjectImage[]

  // ── Stack ───────────────────────────────────────────
  tech: TechTag[]

  // ── Prueba social ──────────────────────────────────
  /** null = se muestra un bloque "testimonio pendiente" */
  testimonial: ProjectTestimonial | null

  // ── Links ───────────────────────────────────────────
  liveUrl: string | null
  repoUrl: string | null

  // ── Navegación prev/next ────────────────────────────
  prevSlug: string | null
  nextSlug: string | null
}

// ─────────────────────────────────────────────────────────────────────────────
// PROYECTOS
// ─────────────────────────────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    slug: 'aura-tcg-store',
    order: 1,
    featured: true,
    type: 'E-commerce · TCG',
    name: 'Aura TCG Store',
    cover: {
      src: null,
      alt: 'Portada de Aura TCG Store, tienda online de cartas coleccionables',
      label: 'Portada',
    },

    title: 'Aura TCG',
    titleAccent: 'Store',
    category: 'E-commerce · TCG · Rengo',
    outcome: 'El catálogo dejó de vivir en WhatsApp.',
    summary:
      'Sellados, singles, accesorios y juegos con stock, precio y preventa en línea. El checkout ordena el pedido antes de coordinar el pago.',
    benefit:
      'Menos mensajes repetidos, más ventas que llegan solas y un historial que el equipo puede consultar.',

    client: 'Aura TCG Store',
    city: 'Rengo',
    location: 'Rengo, VI',
    projectType: 'E-commerce + catálogo',
    deliveryTime: '[PLAZO]',
    package: 'Sistemas a Medida',
    year: '2026',
    status: 'En producción',

    description: [
      'Aura TCG Store vende cartas selladas, singles, accesorios y juegos de mesa en Rengo. También organiza torneos. La tienda y la comunidad crecían juntas, pero el catálogo vivía en planillas y el pedido en WhatsApp.',
      'Construimos la tienda completa: catálogo con filtros, búsqueda, cuenta de usuario, carrito, checkout y preventas. El stock es real y cada pedido queda registrado antes de coordinar el pago.',
      'La tienda comparte un backend con AuraTOM: un mismo backend compartido y un login unificado (SSO). Comprar y competir son dos productos distintos, pero el usuario entra una sola vez y su cuenta, su historial y sus datos viajan entre ambos.',
    ],
    challenge:
      'Publicar stock, responder precios y cerrar pedidos por mensaje no escala. Cada preventa era una conversación aparte y el catálogo se desactualizaba.',
    challengePoints: [
      'Stock en planilla.',
      'Pedidos en WhatsApp.',
      'Catálogo que dependía de una respuesta manual.',
    ],
    solution:
      'La tienda se construyó sobre tres decisiones: que el catálogo se pueda recorrer solo, que el pedido quede registrado y que la confianza se vea en los detalles.',
    decisions: [
      {
        title: 'Catálogo que se puede filtrar',
        text: 'Juego, tipo de producto, estado y precio. Cada ficha muestra stock y si es preventa.',
      },
      {
        title: 'Checkout que ordena el pedido',
        text: 'El carrito genera un pedido formal y deriva al canal de pago que el negocio ya usa: transferencia y WhatsApp.',
      },
      {
        title: 'Confianza en los detalles',
        text: 'Cuentas con Google y Discord, historial, FAQ, envíos, retiro en tienda y páginas legales. La tienda se ve tan seria como el negocio.',
      },
    ],
    result:
      'El catálogo se consulta sin preguntar. El pedido llega ordenado y la tienda queda disponible aunque el equipo esté en un torneo o el local esté cerrado.',
    metrics: [
      { value: '04', label: 'categorías', note: 'Sellados, singles, accesorios y juegos' },
      { value: '02', label: 'accesos', note: 'Google y Discord' },
      { value: '01', label: 'flujo de pedido', note: 'Carrito + checkout' },
    ],
    beforeAfter: {
      before: [
        'Stock en planilla.',
        'Pedidos en WhatsApp.',
        'Catálogo que dependía de una respuesta manual.',
      ],
      after: [
        'Catálogo con stock y precio.',
        'Pedido registrado en el checkout.',
        'Pago coordinado con contexto.',
      ],
    },
    scope: [
      'Catálogo y filtros',
      'Búsqueda',
      'Ficha de producto',
      'Cuenta Google/Discord',
      'Carrito y checkout',
      'Preventas',
      'Envíos y retiro',
      'Páginas legales',
      'Login unificado (SSO)',
      'Enlaces AuraTOM',
    ],

    mainImage: {
      src: null,
      alt: 'Vista principal de la tienda Aura TCG Store',
      label: 'Tienda',
      caption: 'Home de la tienda con catálogo destacado.',
    },
    thumbnails: [
      {
        src: null,
        alt: 'Catálogo de productos con filtros por juego y tipo',
        label: 'Catálogo',
        caption: 'Filtros por juego, tipo, estado y precio.',
      },
      {
        src: null,
        alt: 'Ficha de producto con stock y preventa',
        label: 'Producto',
        caption: 'Ficha con stock real y estado de preventa.',
      },
      {
        src: null,
        alt: 'Carrito y checkout de Aura TCG Store',
        label: 'Checkout',
        caption: 'Pedido generado antes de coordinar el pago.',
      },
    ],
    gallery: [
      {
        src: null,
        alt: 'Página de inicio de Aura TCG Store',
        label: 'Inicio',
        caption: 'Portada con categorías y productos destacados.',
      },
      {
        src: null,
        alt: 'Catálogo de cartas singles',
        label: 'Singles',
        caption: 'Catálogo de cartas individuales.',
      },
      {
        src: null,
        alt: 'Vista móvil de la tienda',
        label: 'Mobile',
        caption: 'Navegación y compra desde el celular.',
      },
    ],

    tech: [
      { name: 'Next.js', color: '#ffffff', role: 'Frontend y SSR' },
      { name: 'TypeScript', color: '#3178c6', role: 'Tipado' },
      { name: 'Tailwind', color: '#38bdf8', role: 'Sistema visual' },
      { name: 'Supabase', color: '#3ecf8e', role: 'Datos, auth y almacenamiento' },
      { name: 'TCGdex', color: '#f2c94c', role: 'Catálogo e imágenes de cartas' },
      { name: 'Vercel', color: '#ffffff', role: 'Despliegue' },
    ],

    testimonial: null,

    liveUrl: 'https://auratcgstore.cl',
    repoUrl: null,

    prevSlug: null,
    nextSlug: 'aura-torneos',
  },

  {
    slug: 'aura-torneos',
    order: 2,
    featured: true,
    type: 'Plataforma · Comunidad',
    name: 'Aura Torneos',
    cover: {
      src: null,
      alt: 'Portada de Aura Torneos, plataforma de gestión de torneos TCG',
      label: 'Portada',
    },

    title: 'Aura',
    titleAccent: 'Torneos',
    category: 'Plataforma · Torneos · Comunidad',
    outcome: 'Torneos sin planilla ni grupo de WhatsApp.',
    summary:
      'Pairings, standings y ranking en vivo. El jugador consulta solo; el organizador vuelve a mirar la mesa, no la pantalla.',
    benefit:
      'Menos errores de armado, menos consultas y una comunidad que vuelve por el ranking.',

    client: 'Aura TCG',
    city: 'Rengo',
    location: 'Rengo, VI',
    projectType: 'Plataforma de torneos',
    deliveryTime: '[PLAZO]',
    package: 'Sistemas a Medida',
    year: '2026',
    status: 'En producción',

    description: [
      'Aura Torneos es la plataforma con la que Aura TCG organiza torneos en Rengo y O’Higgins. Comparte el backend con la tienda —mismo backend compartido— y usa un login unificado (SSO): la cuenta del jugador sirve para comprar y para competir.',
      'Antes, los pairings se armaban a mano y los resultados se preguntaban por WhatsApp. Hoy el jugador entra a su portal, ve su mesa, su ronda y su posición. El organizador administra el torneo desde un panel.',
      'Funciona en el celular, en la mesa del torneo, y soporta modo offline cuando la señal no ayuda.',
    ],
    challenge:
      'Un error en una ronda obligaba a rehacer el torneo. El organizador respondía uno por uno y el ranking se actualizaba cuando alguien tenía tiempo.',
    challengePoints: [
      'Pairings manuales.',
      'Resultados consultados por WhatsApp.',
      'Ranking desactualizado.',
    ],
    solution:
      'La plataforma se ordenó alrededor de un solo estado del torneo. Todo lo demás —portal, panel, ranking— lee y escribe sobre esa misma fuente.',
    decisions: [
      {
        title: 'Un solo estado del torneo',
        text: 'Inscripción, pairings, resultados y standings salen de la misma fuente. Un cambio en la ronda se refleja para todos.',
      },
      {
        title: 'Cada rol ve lo suyo',
        text: 'El jugador entra a su portal y ve mesa, ronda y posición. El staff administra desde un panel. El público sigue el torneo sin preguntar.',
      },
      {
        title: 'Pensado para el local',
        text: 'Funciona en el celular y soporta modo offline. Si la señal falla, la interfaz sigue y avisa cuando está sin conexión.',
      },
    ],
    result:
      'El torneo se administra desde un solo lugar. El jugador deja de preguntar y el organizador recupera el tiempo que gastaba respondiendo.',
    metrics: [
      { value: '03', label: 'vistas', note: 'Jugador, staff y público' },
      { value: '01', label: 'estado del torneo', note: 'Pairings, resultados y ranking' },
      { value: 'PWA', label: 'offline', note: 'Sigue disponible sin conexión' },
    ],
    beforeAfter: {
      before: [
        'Planilla para armar rondas.',
        'Grupo de WhatsApp para resultados.',
        'Organizador respondiendo posición por posición.',
      ],
      after: [
        'Un estado único del torneo.',
        'Acceso por rol: jugador, staff y público.',
        'Ranking en vivo.',
      ],
    },
    scope: [
      'Inscripciones',
      'Pairings',
      'Resultados',
      'Standings',
      'Ranking',
      'Portal jugador',
      'Panel staff',
      'PWA / offline',
      'Multi-juego',
      'Listado de torneos',
    ],

    mainImage: {
      src: null,
      alt: 'Vista principal de Aura Torneos',
      label: 'Plataforma',
      caption: 'Home con próximos torneos y acceso al portal.',
    },
    thumbnails: [
      {
        src: null,
        alt: 'Listado de torneos disponibles',
        label: 'Torneos',
        caption: 'Próximos torneos y filtros.',
      },
      {
        src: null,
        alt: 'Detalle de torneo con pairings y standings',
        label: 'Pairings',
        caption: 'Rondas, mesas y resultados.',
      },
      {
        src: null,
        alt: 'Ranking comunitario de jugadores',
        label: 'Ranking',
        caption: 'Posiciones de la comunidad.',
      },
    ],
    gallery: [
      {
        src: null,
        alt: 'Portal del jugador de Aura Torneos',
        label: 'Jugador',
        caption: 'Inscripción y estado del torneo.',
      },
      {
        src: null,
        alt: 'Panel de administración del staff',
        label: 'Staff',
        caption: 'Control de rondas y resultados.',
      },
      {
        src: null,
        alt: 'Vista móvil de Aura Torneos',
        label: 'Mobile',
        caption: 'Uso en la mesa del torneo.',
      },
    ],

    tech: [
      { name: 'Next.js', color: '#ffffff', role: 'Frontend' },
      { name: 'TypeScript', color: '#3178c6', role: 'Tipado' },
      { name: 'Tailwind', color: '#38bdf8', role: 'Sistema visual' },
      { name: 'Supabase', color: '#3ecf8e', role: 'Datos y auth' },
      { name: 'PWA', color: '#00F0FF', role: 'Resiliencia offline' },
      { name: 'Vercel', color: '#ffffff', role: 'Despliegue' },
    ],

    testimonial: null,

    liveUrl: 'https://torneos.auratcgstore.cl',
    repoUrl: null,

    prevSlug: 'aura-tcg-store',
    nextSlug: 'muebles-el-romero',
  },

  {
    slug: 'muebles-el-romero',
    order: 3,
    featured: true,
    type: 'Catálogo interactivo · Retail',
    name: 'Muebles El Romero',
    cover: {
      src: null,
      alt: 'Portada de Muebles El Romero, catálogo interactivo de muebles',
      label: 'Portada',
    },

    title: 'Muebles El',
    titleAccent: 'Romero',
    category: 'Catálogo interactivo · Retail · Santiago',
    outcome: 'El mueble se arma antes de pedir presupuesto.',
    summary:
      'El cliente combina madera, cubierta y tela sobre una foto real. Llega al formulario con una configuración, no con una duda.',
    benefit:
      'Menos idas y vueltas para cotizar, menos preguntas repetidas y un catálogo que el negocio puede actualizar sin depender de un desarrollador.',

    client: 'Muebles El Romero',
    city: 'Santiago',
    location: 'La Granja, RM',
    projectType: 'Catálogo interactivo',
    deliveryTime: '[PLAZO]',
    package: 'Sistemas a Medida',
    year: '[AÑO]',
    status: 'En producción',

    description: [
      'Muebles El Romero fabrica comedores y muebles a medida en La Granja, Santiago, desde 2010. Su catálogo se vende en el local y por WhatsApp, pero el cliente no podía imaginar cómo se vería su combinación.',
      'Construimos dos catálogos: uno clásico para recorrer los modelos y uno interactivo para personalizarlos. El cliente elige el mueble, cambia la madera, la cubierta y la tela de las sillas, y ve el resultado en capas sobre una foto real.',
      'La configuración llega al formulario de pedido. El equipo recibe una intención concreta, no una pregunta abierta sobre colores.',
    ],
    challenge:
      'Cada cotización empezaba con las mismas preguntas: qué modelo, qué madera, qué color, qué tela. El cliente decidía a ciegas y el equipo repetía explicaciones.',
    challengePoints: [
      'Cotizaciones que empezaban de cero.',
      'Decisiones de color sin referencia visual.',
      'Catálogo dependiente de un tercero para actualizarse.',
    ],
    solution:
      'El configurador se planteó como una decisión guiada por datos del producto, no como un formulario largo. Primero se elige el mueble; después, los materiales.',
    decisions: [
      {
        title: 'Dos formas de recorrer el catálogo',
        text: 'Un catálogo clásico para ver modelos, medidas y materiales; un configurador para el cliente que ya sabe qué quiere cambiar.',
      },
      {
        title: 'Configurador por capas',
        text: 'Madera, cubierta y tela de las sillas. Cada cambio se ve al instante sobre una foto real del mueble.',
      },
      {
        title: 'Del configurador al pedido',
        text: 'La configuración se resume en el formulario. El equipo recibe una intención concreta y el catálogo se administra desde WordPress.',
      },
    ],
    result:
      'El cliente llega a la cotización con una combinación elegida. El equipo responde sobre un pedido concreto y el catálogo se actualiza desde el panel.',
    metrics: [
      { value: '03', label: 'capas', note: 'Madera, cubierta y tela' },
      { value: '10', label: 'modelos', note: 'Catálogo al momento de revisar' },
      { value: '01', label: 'panel', note: 'Catálogo administrable en WordPress' },
    ],
    beforeAfter: {
      before: [
        'El cliente preguntaba colores por mensaje.',
        'El equipo explicaba combinaciones una por una.',
        'La cotización empezaba sin referencia visual.',
      ],
      after: [
        'El cliente arma la combinación y la ve.',
        'El formulario llega con la configuración resuelta.',
        'El catálogo se actualiza desde WordPress.',
      ],
    },
    scope: [
      'Catálogo clásico',
      'Configurador interactivo',
      'Fichas de producto',
      'Formulario de pedido',
      'Panel WordPress',
      'SEO local',
      'WhatsApp',
      'Medios de pago',
    ],

    mainImage: {
      src: null,
      alt: 'Vista principal de Muebles El Romero',
      label: 'Inicio',
      caption: 'Portada con acceso a los dos catálogos.',
    },
    thumbnails: [
      {
        src: null,
        alt: 'Catálogo clásico de muebles',
        label: 'Catálogo',
        caption: 'Modelos, medidas y materiales.',
      },
      {
        src: null,
        alt: 'Configurador interactivo de muebles',
        label: 'Configurador',
        caption: 'Capas de madera, cubierta y tela.',
      },
      {
        src: null,
        alt: 'Formulario de pedido de muebles',
        label: 'Pedido',
        caption: 'Resumen de la configuración.',
      },
    ],
    gallery: [
      {
        src: null,
        alt: 'Ficha de producto de un comedor',
        label: 'Producto',
        caption: 'Detalle de medidas y materiales.',
      },
      {
        src: null,
        alt: 'Configurador con cambio de color de madera',
        label: 'Configurador',
        caption: 'Vista previa por capas.',
      },
      {
        src: null,
        alt: 'Vista móvil del catálogo',
        label: 'Mobile',
        caption: 'Catálogo y configuración desde el celular.',
      },
    ],

    tech: [
      { name: 'React', color: '#61dafb', role: 'Interfaz' },
      { name: 'Vite', color: '#646cff', role: 'Build' },
      { name: 'TypeScript', color: '#3178c6', role: 'Tipado' },
      { name: 'Tailwind', color: '#38bdf8', role: 'Sistema visual' },
      { name: 'Fabric.js', color: '#FF6B35', role: 'Canvas del configurador' },
      { name: 'WordPress API', color: '#21759b', role: 'Catálogo administrable' },
      { name: 'Hostinger', color: '#673de6', role: 'Hosting' },
    ],

    testimonial: null,

    liveUrl: 'https://muebleselromero.cl',
    repoUrl: null,

    prevSlug: 'aura-torneos',
    nextSlug: 'delomai',
  },

  {
    slug: 'delomai',
    order: 4,
    featured: true,
    type: 'Sitio de marca · Cerveza artesanal',
    name: 'Délomai',
    cover: {
      src: null,
      alt: 'Portada de Délomai, cervecería artesanal de Rancagua',
      label: 'Portada',
    },

    title: 'Cervecería',
    titleAccent: 'Délomai',
    category: 'Sitio de marca · Cerveza artesanal · Rancagua',
    outcome: 'Una marca con historia, sin depender de Instagram para contarla.',
    summary:
      'Seis variedades, beerpacks y el relato de la cervecería en un solo lugar. El pedido sigue llegando por WhatsApp, pero ahora llega con contexto.',
    benefit:
      'Más claridad para el cliente, menos preguntas repetidas para el equipo y una marca que se ve del tamaño de su historia.',

    client: 'Cervecería Délomai',
    city: 'Rancagua',
    location: 'Rancagua, VI',
    projectType: 'Sitio de marca',
    deliveryTime: '[PLAZO]',
    package: 'Webs y Plataformas',
    year: '[AÑO]',
    status: 'En producción',

    description: [
      'Délomai es una microcervecería de Rancagua que nació en 2019. Hace cerveza con cuatro ingredientes y una historia que hasta entonces se contaba en redes sociales, boca a boca y en la etiqueta.',
      'El sitio reúne la historia, las seis variedades y los beerpacks en un recorrido que se siente como la marca: fotografía, color y texto con espacio. Cada variedad tiene su ficha; cada pack, un camino directo a WhatsApp.',
      'No es una tienda online. Es la casa digital de la marca: el lugar al que se manda a alguien cuando pregunta qué hacen, qué venden y dónde comprar.',
    ],
    challenge:
      'La marca existía, pero su relato estaba disperso. Quien quería conocer las variedades o comprar un pack dependía de una conversación.',
    challengePoints: [
      'Historia repartida entre redes y etiquetas.',
      'Variedades sin fichas propias.',
      'Pedido que empezaba con “hola, ¿qué tienen?”.',
    ],
    solution:
      'La marca se ordenó como un recorrido: primero la historia, después las variedades y al final el pedido. Sin carrito, porque la operación no lo necesita.',
    decisions: [
      {
        title: 'Arquitectura de marca',
        text: 'Inicio, historia, seis fichas de variedad y beerpacks. Un recorrido que se puede entender sin haber probado la cerveza.',
      },
      {
        title: 'Fotografía y ritmo',
        text: 'El layout deja respirar las botellas; el texto acompaña. La marca se ve como lo que es, no como un catálogo genérico.',
      },
      {
        title: 'Pedido sin fricción',
        text: 'Cada CTA deriva a WhatsApp. No prometemos un carrito que la operación no necesita: el pedido empieza con el producto ya elegido.',
      },
    ],
    result:
      'La marca tiene un lugar propio para explicarse y vender. El catálogo se comparte con un link y la conversación empieza con el producto elegido.',
    metrics: [
      { value: '06', label: 'variedades', note: 'Cada una con ficha propia' },
      { value: '09', label: 'páginas', note: 'Inicio, about, variedades y packs' },
      { value: '01', label: 'canal', note: 'Pedido por WhatsApp' },
    ],
    beforeAfter: {
      before: [
        'Historia repartida entre redes y etiquetas.',
        'Variedades sin una ficha central.',
        'Pedido que empezaba preguntando qué había.',
      ],
      after: [
        'Un sitio que ordena el relato.',
        'Seis variedades y beerpacks con link propio.',
        'Pedido por WhatsApp con el producto elegido.',
      ],
    },
    scope: [
      'Arquitectura de contenido',
      'Diseño visual',
      '9 páginas',
      'Fichas de variedad',
      'Beerpacks',
      'Integración WhatsApp',
      'SEO y Open Graph',
      'Imágenes WebP',
    ],

    mainImage: {
      src: null,
      alt: 'Vista principal del sitio de Délomai',
      label: 'Inicio',
      caption: 'Portada con la fotografía de marca.',
    },
    thumbnails: [
      {
        src: null,
        alt: 'Ficha de una variedad de cerveza Délomai',
        label: 'Variedad',
        caption: 'Ficha de producto con notas y relato.',
      },
      {
        src: null,
        alt: 'Página de beerpacks de Délomai',
        label: 'Beerpacks',
        caption: 'Packs y camino a WhatsApp.',
      },
      {
        src: null,
        alt: 'Historia de la cervecería Délomai',
        label: 'Historia',
        caption: 'About de la marca.',
      },
    ],
    gallery: [
      {
        src: null,
        alt: 'Página de inicio de Délomai',
        label: 'Inicio',
        caption: 'Fotografía y relato de marca.',
      },
      {
        src: null,
        alt: 'Ficha de variedad Amber Ale',
        label: 'Variedades',
        caption: 'Seis fichas de producto.',
      },
      {
        src: null,
        alt: 'Vista móvil del sitio Délomai',
        label: 'Mobile',
        caption: 'Navegación y pedido desde el celular.',
      },
    ],

    tech: [
      { name: 'Astro', color: '#ff5d01', role: 'Sitio estático' },
      { name: 'CSS', color: '#663399', role: 'Sistema visual' },
      { name: 'WebP', color: '#00F0FF', role: 'Optimización de imágenes' },
      { name: 'WhatsApp', color: '#25d366', role: 'Canal de pedido' },
      { name: 'SEO / OG', color: '#00F0FF', role: 'Indexación y compartir' },
    ],

    testimonial: null,

    liveUrl: 'https://delomai.cl',
    repoUrl: null,

    prevSlug: 'muebles-el-romero',
    nextSlug: null,
  },
]

// ─── Helpers ─────────────────────────────────────────────────────────────────

/** Retorna todos los proyectos ordenados por `order`. */
export function getProjects(): Project[] {
  return [...projects].sort((a, b) => a.order - b.order)
}

/** Retorna los proyectos destacados, ordenados. */
export function getFeaturedProjects(): Project[] {
  return getProjects().filter(project => project.featured)
}

/** Retorna un proyecto por slug. Undefined si no existe. */
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find(project => project.slug === slug)
}

/** Retorna todos los slugs — útil para generateStaticParams en Next.js */
export function getAllProjectSlugs(): string[] {
  return projects.map(project => project.slug)
}

/** Retorna el nombre del proyecto prev/next para la navegación */
export function getAdjacentProjects(slug: string): {
  prev: Pick<Project, 'slug' | 'name'> | null
  next: Pick<Project, 'slug' | 'name'> | null
} {
  const current = getProjectBySlug(slug)
  if (!current) return { prev: null, next: null }

  const prev = current.prevSlug ? getProjectBySlug(current.prevSlug) ?? null : null
  const next = current.nextSlug ? getProjectBySlug(current.nextSlug) ?? null : null

  return {
    prev: prev ? { slug: prev.slug, name: prev.name } : null,
    next: next ? { slug: next.slug, name: next.name } : null,
  }
}
