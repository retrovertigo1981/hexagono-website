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

export type TechIconName =
  | 'nextdotjs'
  | 'typescript'
  | 'tailwindcss'
  | 'supabase'
  | 'vercel'
  | 'react'
  | 'vite'
  | 'wordpress'
  | 'hostinger'
  | 'reactrouter'
  | 'spotify'
  | 'instagram'
  | 'astro'
  | 'css'
  | 'whatsapp'
  | 'pwa'
  | 'webp'
  | 'scf'
  | 'tcdex'
  | 'seo'

export interface TechTag {
  name: string
  /** Color del dot indicador (fallback si no hay icono). */
  color: string
  /** Qué hace esa tecnología en el proyecto. Se muestra en el detalle. */
  role: string
  /** Icono del stack en components/tech-icon.tsx. */
  icon?: TechIconName
}

export interface ProjectImage {
  /** Ruta relativa desde /public. null = placeholder visible. */
  src: string | null
  alt: string
  /** Etiqueta que aparece sobre la imagen o en el placeholder. */
  label: string
  /** Texto opcional bajo la imagen en la galería. */
  caption?: string
  /** Orientación de la captura: landscape 16:10 (default) o portrait 9:16 para móvil. */
  orientation?: 'landscape' | 'portrait'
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
      src: '/images/work/aura-tcg-store/cover.webp',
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
      src: '/images/work/aura-tcg-store/hero.webp',
      alt: 'Catálogo de productos sellados de Aura TCG Store con filtros y precios',
      label: 'Tienda',
      caption: 'Catálogo de sellados con filtros, stock y precios.',
    },
    thumbnails: [
      {
        src: '/images/work/aura-tcg-store/thumb-01.webp',
        alt: 'Ficha de producto 30th Celebration Binder Collection con stock y precio',
        label: 'Producto',
        caption: 'Ficha con stock real y estado de preventa.',
      },
      {
        src: '/images/work/aura-tcg-store/thumb-02.webp',
        alt: 'Carrito lateral de Aura TCG Store con producto agregado y acceso al checkout',
        label: 'Carrito',
        caption: 'Pedido listo para ir al checkout.',
      },
      {
        src: '/images/work/aura-tcg-store/thumb-03.webp',
        alt: 'Catálogo de accesorios TCG de Aura TCG Store',
        label: 'Accesorios',
        caption: 'Fundas, playmats y cajas.',
      },
    ],
    gallery: [
      {
        src: '/images/work/aura-tcg-store/gallery-01.webp',
        alt: 'Sección de sellados y beneficios en la tienda Aura TCG Store',
        label: 'Inicio',
        caption: 'Portada con sellados y productos destacados.',
      },
      {
        src: '/images/work/aura-tcg-store/gallery-02.webp',
        alt: 'Catálogo de cartas singles',
        label: 'Singles',
        caption: 'Catálogo de cartas individuales.',
      },
      {
        src: '/images/work/aura-tcg-store/gallery-03.webp',
        alt: 'Vista móvil del catálogo de sellados',
        label: 'Mobile',
        caption: 'Navegación y compra desde el celular.',
      },
    ],

    tech: [
      { name: 'Next.js', color: '#ffffff', role: 'Frontend y SSR', icon: 'nextdotjs' },
      { name: 'TypeScript', color: '#3178c6', role: 'Tipado', icon: 'typescript' },
      { name: 'Tailwind', color: '#38bdf8', role: 'Sistema visual', icon: 'tailwindcss' },
      { name: 'Supabase', color: '#3ecf8e', role: 'Datos, auth y almacenamiento', icon: 'supabase' },
      { name: 'TCGdex', color: '#f2c94c', role: 'Catálogo e imágenes de cartas', icon: 'tcdex' },
      { name: 'Vercel', color: '#ffffff', role: 'Despliegue', icon: 'vercel' },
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
      src: '/images/work/aura-torneos/cover.webp',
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
      src: '/images/work/aura-torneos/hero.webp',
      alt: 'Home de Aura Torneos con acceso a torneos, ranking y portal de jugadores',
      label: 'Plataforma',
      caption: 'Home con próximos torneos y acceso al portal.',
    },
    thumbnails: [
      {
        src: '/images/work/aura-torneos/thumb-01.webp',
        alt: 'Listado de torneos abiertos de AuraTOM',
        label: 'Torneos',
        caption: 'Calendario de torneos abiertos.',
      },
      {
        src: '/images/work/aura-torneos/thumb-02.webp',
        alt: 'Ranking comunitario de AuraTOM por juego y período',
        label: 'Ranking',
        caption: 'Ranking comunitario y esquema de puntos.',
      },
      {
        src: '/images/work/aura-torneos/thumb-03.webp',
        alt: 'Portal de jugadores de Aura Torneos con Google y Discord',
        label: 'Portal',
        caption: 'Acceso al portal de jugadores.',
      },
    ],
    gallery: [
      {
        src: '/images/work/aura-torneos/gallery-01.webp',
        alt: 'Acceso exclusivo para staff de Aura Torneos',
        label: 'Staff',
        caption: 'Acceso exclusivo para staff.',
      },
      {
        src: '/images/work/aura-torneos/gallery-02.webp',
        alt: 'Vista móvil de la home de Aura Torneos',
        label: 'Mobile',
        caption: 'Home responsive en el celular.',
      },
      {
        src: '/images/work/aura-torneos/gallery-03.webp',
        alt: 'Portal de jugadores de Aura Torneos en móvil',
        label: 'Portal móvil',
        caption: 'Acceso al portal desde el celular.',
        orientation: 'portrait',
      },
    ],

    tech: [
      { name: 'Next.js', color: '#ffffff', role: 'Frontend', icon: 'nextdotjs' },
      { name: 'TypeScript', color: '#3178c6', role: 'Tipado', icon: 'typescript' },
      { name: 'Tailwind', color: '#38bdf8', role: 'Sistema visual', icon: 'tailwindcss' },
      { name: 'Supabase', color: '#3ecf8e', role: 'Datos y auth', icon: 'supabase' },
      { name: 'PWA', color: '#00F0FF', role: 'Resiliencia offline', icon: 'pwa' },
      { name: 'Vercel', color: '#ffffff', role: 'Despliegue', icon: 'vercel' },
    ],

    testimonial: null,

    liveUrl: 'https://torneos.auratcgstore.cl',
    repoUrl: null,

    prevSlug: 'aura-tcg-store',
    nextSlug: 'proyecto-cuchaforas',
  },

  {
    slug: 'proyecto-cuchaforas',
    order: 3,
    featured: true,
    type: 'Cartografía artística · Cultura',
    name: 'Proyecto Cucháforas',
    cover: {
      src: '/images/work/proyecto-cuchaforas/cover.webp',
      alt: 'Portada de Proyecto Cucháforas, cartografía artística de mujeres que crean y crían en Chile',
      label: 'Portada',
    },

    title: 'Proyecto',
    titleAccent: 'Cucháforas',
    category: 'Cartografía artística · Cultura · Chile',
    outcome: 'Una cartografía que volvió a la vida sin tocar el frontend.',
    summary:
      'El WordPress original se perdió. Reconstruimos el CMS headless y reconectamos el frontend para reunir 18 historias de artesanas de Chile.',
    benefit:
      'El equipo editorial vuelve a publicar creadoras desde un panel propio sin depender de un desarrollador ni poner en riesgo el sitio.',

    client: 'Proyecto Cucháforas',
    city: 'Olmué',
    location: 'Olmué, V',
    projectType: 'Cartografía digital + CMS headless',
    deliveryTime: '[PLAZO]',
    package: 'Webs y Plataformas',
    year: '2026',
    status: 'En producción',

    description: [
      'Cucháforas es una cartografía artística digital que reúne historias, obras y oficios de mujeres artesanas de Chile que crean y crían. El proyecto, financiado por Fondart 2025, tiene al taller y la cuchara como símbolo y a 18 creadoras como protagonistas.',
      'Cuando el WordPress original se perdió, solo sobrevivió el frontend en React y Vite. Reconstruimos desde cero la capa de administración con WordPress headless, un plugin propio y Secure Custom Fields, manteniendo intacto el contrato que el frontend ya consumía.',
      'Hoy el equipo vuelve a cargar artesanas, biografías, imágenes y trabajos desde wp-admin. El sitio se prerenderiza en cada build con sitemap, JSON-LD, redirects y un formulario de contacto propio con hCaptcha.',
    ],
    challenge:
      'El contenido había quedado atrapado: el CMS original no existía y el frontend no tenía de dónde leer las 18 fichas de creadoras. Había que recuperar la administración sin migrar datos ni reescribir el sitio.',
    challengePoints: [
      'WordPress original perdido y sin respaldo de contenido.',
      'Solo sobrevivía el frontend React/Vite.',
      'El contrato de la API debía mantenerse sin cambios.',
    ],
    solution:
      'Separamos el problema en dos: reconstruir la fuente de contenido con un CMS headless propio y dejar que el frontend siguiera hablando el mismo idioma de siempre.',
    decisions: [
      {
        title: 'WordPress headless con plugin propio',
        text: 'cuchaforas-core registra el CPT de artesanas, los campos SCF, la API cuchaforas/v1, el contacto y el hardening. Sin licencias ni builders.',
      },
      {
        title: 'El frontend no se toca',
        text: 'React, Vite y React Router siguen consumiendo la misma forma { id, title.rendered, acf }. La posición en la cartografía se deriva del id, no se administra.',
      },
      {
        title: 'SEO y contacto desde el build',
        text: 'Prerender por ruta, sitemap, robots, JSON-LD, redirects 301 y formulario con hCaptcha, honeypot y rate limit dentro del plugin.',
      },
    ],
    result:
      'La cartografía está en producción de nuevo. Las 18 creadoras se pueden recorrer, filtrar y abrir en fichas propias, y el equipo editorial recuperó el control sin tocar una línea del frontend.',
    metrics: [
      { value: '18', label: 'creadoras', note: 'Fichas y obras en la cartografía' },
      { value: '06', label: 'rutas', note: 'Inicio, proyecto, proceso, creadoras, equipo y contacto' },
      { value: '01', label: 'CMS headless', note: 'WordPress + plugin propio + SCF' },
    ],
    beforeAfter: {
      before: [
        'El CMS original ya no existía.',
        'El frontend no tenía contenido que mostrar.',
        'Actualizar una ficha dependía de un desarrollador.',
      ],
      after: [
        'Panel WordPress propio para el equipo.',
        '18 artesanas publicadas con ficha y obras.',
        'Build con prerender, sitemap y JSON-LD.',
      ],
    },
    scope: [
      'Cartografía interactiva',
      '18 fichas de creadoras',
      'El Proyecto y El Proceso',
      'Equipo y contacto',
      'CMS WordPress headless',
      'Plugin cuchaforas-core',
      'API REST propia',
      'SCF y biblioteca de medios',
      'Formulario con hCaptcha',
      'SEO, sitemap y JSON-LD',
      'Prerender por ruta',
      'Redirects 301',
    ],

    mainImage: {
      src: '/images/work/proyecto-cuchaforas/hero.webp',
      alt: 'Cartografía interactiva de Cucháforas con puntos de artesanas sobre una madera',
      label: 'Cartografía',
      caption: 'Cartografía con las 18 creadoras y sus territorios.',
    },
    thumbnails: [
      {
        src: '/images/work/proyecto-cuchaforas/thumb-01.webp',
        alt: 'Portada de la página El Proyecto de Cucháforas',
        label: 'Proyecto',
        caption: 'Arte, crianza y cuidado.',
      },
      {
        src: '/images/work/proyecto-cuchaforas/thumb-02.webp',
        alt: 'Página El Proceso de Cucháforas con los seis momentos del taller',
        label: 'Proceso',
        caption: 'Seis momentos del taller.',
      },
      {
        src: '/images/work/proyecto-cuchaforas/thumb-03.webp',
        alt: 'Ficha de una creadora en Cucháforas con biografía y trabajos',
        label: 'Creadora',
        caption: 'Historia, oficio y obras.',
      },
    ],
    gallery: [
      {
        src: '/images/work/proyecto-cuchaforas/gallery-01.webp',
        alt: 'Formulario de contacto de Cucháforas con hCaptcha',
        label: 'Contacto',
        caption: 'Formulario propio con hCaptcha y honeypot.',
      },
      {
        src: '/images/work/proyecto-cuchaforas/gallery-02.webp',
        alt: 'Página del equipo de Cucháforas',
        label: 'Equipo',
        caption: 'Equipo interdisciplinario.',
      },
      {
        src: '/images/work/proyecto-cuchaforas/gallery-03.webp',
        alt: 'Vista móvil de la portada de Cucháforas',
        label: 'Mobile',
        caption: 'Portada responsive en el celular.',
        orientation: 'portrait',
      },
    ],

    tech: [
      { name: 'React', color: '#61dafb', role: 'Interfaz', icon: 'react' },
      { name: 'Vite', color: '#646cff', role: 'Build y prerender', icon: 'vite' },
      { name: 'TypeScript', color: '#3178c6', role: 'Tipado', icon: 'typescript' },
      { name: 'Tailwind', color: '#38bdf8', role: 'Sistema visual', icon: 'tailwindcss' },
      { name: 'WordPress', color: '#21759b', role: 'CMS headless', icon: 'wordpress' },
      { name: 'SCF', color: '#00F0FF', role: 'Campos personalizados', icon: 'scf' },
      { name: 'Hostinger', color: '#673de6', role: 'Hosting', icon: 'hostinger' },
    ],

    testimonial: null,

    liveUrl: 'https://proyectocuchaforas.cl',
    repoUrl: null,

    prevSlug: 'aura-torneos',
    nextSlug: 'up10',
  },

  {
    slug: 'up10',
    order: 4,
    featured: true,
    type: 'Revista musical · Medios',
    name: 'UP10',
    cover: {
      src: '/images/work/up10/cover.webp',
      alt: 'Portada de UP10, revista musical chilena',
      label: 'Portada',
    },

    title: 'UP10',
    titleAccent: 'Revista musical',
    category: 'Revista musical · Medios · Chile',
    outcome: 'Un medio musical con identidad propia, no un blog más.',
    summary:
      'Noticias, entrevistas, eventos, podcast y el Ranking UP10 conectado a Spotify. Todo administrado desde un CMS headless.',
    benefit:
      'El equipo publica desde WordPress y la revista se mantiene rápida, indexable y viva con datos reales de Spotify e Instagram.',

    client: 'UP10',
    city: 'Chile',
    location: 'Chile',
    projectType: 'Revista digital + CMS headless',
    deliveryTime: '[PLAZO]',
    package: 'Webs y Plataformas',
    year: '2026',
    status: 'En producción',

    description: [
      'UP10 es una revista musical chilena que desde 2018 cubre la actualidad de la música nacional y latinoamericana: noticias, entrevistas, eventos, podcast y su propio ranking. Su lema es “Más música, menos problemas”.',
      'El sitio anterior era un WordPress tradicional y no representaba la ambición editorial del medio. Construimos una nueva plataforma con WordPress headless en api.up10.cl, un plugin propio (up10-core) y un frontend en React Router 8, React 19, Vite y Tailwind 4.',
      'La portada reúne la noticia destacada, lo último, la playlist, el feed de Instagram y el newsletter. El Ranking UP10 se sincroniza con Spotify cada 30 minutos y guarda historial semanal; el feed de Instagram también se actualiza solo desde la API.',
    ],
    challenge:
      'UP10 necesitaba dejar de sentirse como un blog y convertirse en una revista musical con personalidad, capaz de reunir editorial, redes, ranking, podcast y eventos sin que el equipo dependiera de un desarrollador.',
    challengePoints: [
      'WordPress tradicional y experiencia de blog.',
      'Contenido disperso entre noticias, Instagram, Spotify y podcast.',
      'Ranking semanal actualizado a mano y sin historial.',
    ],
    solution:
      'La plataforma se armó alrededor de un CMS headless propio y un frontend desacoplado, con integraciones reales para que el contenido vivo no dependa de carga manual.',
    decisions: [
      {
        title: 'Identidad editorial propia',
        text: 'Paleta crema y vino oscuro, tipografía de revista y el número 10 como sistema: 10 noticias, 10 canciones, 10 piezas de Instagram.',
      },
      {
        title: 'CMS headless con contrato tipado',
        text: 'up10-core registra CPTs, taxonomías, SCF y la API up10/v1. El frontend consume tipos compartidos desde packages/api-client y prerenderiza cada ruta.',
      },
      {
        title: 'Integraciones que se mantienen solas',
        text: 'Ranking UP10 con Spotify e historial semanal por cron; Instagram con caché y fallback; podcast y YouTube; newsletter y formulario de contacto.',
      },
    ],
    result:
      'UP10 opera como una revista digital completa: el equipo publica en WordPress, el ranking y el Instagram se actualizan solos y cada nota tiene su HTML, metadatos, OG y RSS listos para compartir.',
    metrics: [
      { value: '10', label: 'canciones', note: 'Ranking semanal sincronizado con Spotify' },
      { value: '10', label: 'piezas IG', note: 'Feed de Instagram con caché y fallback' },
      { value: '+136k', label: 'seguidores', note: 'Audiencia de marca desde 2018' },
    ],
    beforeAfter: {
      before: [
        'Blog tradicional poco representativo del medio.',
        'Ranking UP10 actualizado a mano.',
        'Instagram y Spotify sin conexión con el sitio.',
      ],
      after: [
        'Portada editorial con noticias, playlist e Instagram.',
        'Ranking semanal con historial y movimientos.',
        'CMS headless, prerender y una nota lista para compartir.',
      ],
    },
    scope: [
      'Portada editorial',
      'Noticias y categorías',
      'Entrevistas y eventos',
      'Ranking UP10 con Spotify',
      'Feed de Instagram',
      'Podcast y YouTube',
      'Newsletter',
      'Buscador',
      'Páginas institucionales',
      'WordPress headless + SCF',
      'Plugin up10-core',
      'SEO, OG, RSS y JSON-LD',
      'Prerender por ruta',
      'Hardening y cron en Hostinger',
    ],

    mainImage: {
      src: '/images/work/up10/hero.webp',
      alt: 'Portada editorial de UP10 con grilla de noticias musicales',
      label: 'Portada',
      caption: 'Portada editorial con noticias destacadas y lo último.',
    },
    thumbnails: [
      {
        src: '/images/work/up10/thumb-01.webp',
        alt: 'Ranking UP10 con las diez canciones de la semana',
        label: 'Ranking',
        caption: 'Top 10 semanal conectado a Spotify.',
      },
      {
        src: '/images/work/up10/thumb-02.webp',
        alt: 'Artículo de UP10 con titular, bajada e imagen principal',
        label: 'Noticia',
        caption: 'Nota editorial con SEO y OG propios.',
      },
      {
        src: '/images/work/up10/thumb-03.webp',
        alt: 'Sección de podcast de UP10',
        label: 'Podcast',
        caption: 'Episodios y reproductor integrados.',
      },
    ],
    gallery: [
      {
        src: '/images/work/up10/gallery-01.webp',
        alt: 'Archivo de noticias de UP10',
        label: 'Noticias',
        caption: 'Archivo editorial con portada y últimas notas.',
      },
      {
        src: '/images/work/up10/gallery-02.webp',
        alt: 'Portada de UP10 con la noticia destacada y estadísticas de marca',
        label: 'Inicio',
        caption: 'Noticia destacada y cifras de la marca.',
      },
      {
        src: '/images/work/up10/gallery-03.webp',
        alt: 'Vista móvil de la portada de UP10',
        label: 'Mobile',
        caption: 'Portada responsive en el celular.',
        orientation: 'portrait',
      },
    ],

    tech: [
      { name: 'React 19', color: '#61dafb', role: 'Interfaz', icon: 'react' },
      { name: 'React Router 8', color: '#ca4245', role: 'Framework y rutas', icon: 'reactrouter' },
      { name: 'Tailwind 4', color: '#38bdf8', role: 'Sistema visual', icon: 'tailwindcss' },
      { name: 'WordPress', color: '#21759b', role: 'CMS headless', icon: 'wordpress' },
      { name: 'Vite', color: '#646cff', role: 'Build y prerender', icon: 'vite' },
      { name: 'TypeScript', color: '#3178c6', role: 'Tipado', icon: 'typescript' },
      { name: 'SCF', color: '#00F0FF', role: 'Campos personalizados', icon: 'scf' },
      { name: 'Spotify API', color: '#1db954', role: 'Ranking UP10', icon: 'spotify' },
      { name: 'Instagram API', color: '#e1306c', role: 'Feed de Instagram', icon: 'instagram' },
      { name: 'Hostinger', color: '#673de6', role: 'Hosting y cron', icon: 'hostinger' },
    ],

    testimonial: null,

    liveUrl: 'https://up10.cl',
    repoUrl: null,

    prevSlug: 'proyecto-cuchaforas',
    nextSlug: 'delomai',
  },

  {
    slug: 'delomai',
    order: 5,
    featured: true,
    type: 'Sitio de marca · Cerveza artesanal',
    name: 'Délomai',
    cover: {
      src: '/images/work/delomai/cover.webp',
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
      src: '/images/work/delomai/hero.webp',
      alt: 'Vista principal del sitio de Délomai',
      label: 'Inicio',
      caption: 'Portada con la fotografía de marca.',
    },
    thumbnails: [
      {
        src: '/images/work/delomai/thumb-01.webp',
        alt: 'Ficha de la variedad Amber Ale de Délomai',
        label: 'Variedad',
        caption: 'Ficha de producto con notas y relato.',
      },
      {
        src: '/images/work/delomai/thumb-02.webp',
        alt: 'Página de beerpacks de Délomai',
        label: 'Beerpacks',
        caption: 'Packs y camino a WhatsApp.',
      },
      {
        src: '/images/work/delomai/thumb-03.webp',
        alt: 'Historia de la cervecería Délomai',
        label: 'Historia',
        caption: 'About de la marca.',
      },
    ],
    gallery: [
      {
        src: '/images/work/delomai/gallery-01.webp',
        alt: 'Sección de valores de la cervecería Délomai',
        label: 'Inicio',
        caption: 'Fotografía y relato de marca.',
      },
      {
        src: '/images/work/delomai/gallery-02.webp',
        alt: 'Ficha de la variedad IPA de Délomai',
        label: 'Variedades',
        caption: 'Seis fichas de producto.',
      },
      {
        src: '/images/work/delomai/gallery-03.webp',
        alt: 'Vista móvil del sitio Délomai',
        label: 'Mobile',
        caption: 'Navegación y pedido desde el celular.',
        orientation: 'portrait',
      },
    ],

    tech: [
      { name: 'Astro', color: '#ff5d01', role: 'Sitio estático', icon: 'astro' },
      { name: 'CSS', color: '#663399', role: 'Sistema visual', icon: 'css' },
      { name: 'WebP', color: '#00F0FF', role: 'Optimización de imágenes', icon: 'webp' },
      { name: 'WhatsApp', color: '#25d366', role: 'Canal de pedido', icon: 'whatsapp' },
      { name: 'SEO / OG', color: '#00F0FF', role: 'Indexación y compartir', icon: 'seo' },
    ],

    testimonial: null,

    liveUrl: 'https://delomai.cl',
    repoUrl: null,

    prevSlug: 'up10',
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
