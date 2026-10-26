// ─────────────────────────────────────────────────────────────────────────────
// HEXAGONO 8 — Fuente de datos de proyectos
// Agrega, edita o elimina proyectos desde este archivo.
// El slug debe ser único — se usa como ruta: /work/[slug]
// ─────────────────────────────────────────────────────────────────────────────

export type ProjectStatus = 'En producción' | 'En desarrollo' | 'Completado'

export interface TechTag {
  name: string
  /** Color del dot indicador. Usa un hex o color CSS. */
  color: string
}

export interface ProjectImage {
  /** Ruta relativa desde /public, ej: '/images/project-ecommerce.jpg' */
  src: string
  alt: string
  /** Etiqueta que aparece al hover en la galería, ej: 'Hero section' */
  label: string
}

export interface Project {
  /** Identificador único — define la URL: /work/[slug] */
  slug: string

  // ── Card en WorkSection ─────────────────────────────
  /** Ej: 'E-commerce · Retail' */
  type: string
  /** Nombre corto visible en la card del carril */
  name: string
  /** Imagen de portada para la card del carril */
  image: string

  // ── Hero de la página de detalle ───────────────────
  /** Título completo del proyecto, puede ser diferente a name */
  title: string
  /** Parte del título que se renderiza en color amber */
  titleAccent: string
  /** Categorías del hero, ej: 'Corporativo · Salud · Landing' */
  category: string

  // ── Metadatos del sidebar ───────────────────────────
  client: string
  city: string
  /** Ej: 'Santiago, RM' | 'Rancagua, VI' | 'Providencia, RM' */
  location: string
  /** Ej: 'Landing page' | 'E-commerce' | 'Web corporativa' */
  projectType: string
  /** Ej: '3 semanas' | '5 días hábiles' */
  deliveryTime: string
  /** Ej: 'Webs y Plataformas' | 'Sistemas a Medida' | 'Integraciones e IA' */
  package: string
  year: string
  status: ProjectStatus

  // ── Contenido editorial ─────────────────────────────
  /** Párrafos de descripción. Cada string = un <p> */
  description: string[]
  /** Bloque callout del problema del cliente */
  challenge: string
  /** Párrafos de la solución */
  solution: string[]
  /** Bloque callout del resultado */
  result: string

  // ── Imágenes ────────────────────────────────────────
  /** Imagen principal del mockup de browser */
  mainImage: ProjectImage
  /** Thumbnails del panel lateral (idealmente 3) */
  thumbnails: ProjectImage[]
  /** Galería inferior (idealmente 3) */
  gallery: ProjectImage[]

  // ── Stack ───────────────────────────────────────────
  tech: TechTag[]

  // ── Links ───────────────────────────────────────────
  /** URL del sitio en producción. null si no es público aún. */
  liveUrl: string | null
  /** URL del repo. null si es privado o no aplica. */
  repoUrl: string | null

  // ── Navegación prev/next ────────────────────────────
  /** slug del proyecto anterior (null si es el primero) */
  prevSlug: string | null
  /** slug del proyecto siguiente (null si es el último) */
  nextSlug: string | null
}

// ─────────────────────────────────────────────────────────────────────────────
// PROYECTOS
// ─────────────────────────────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    slug: 'aura-tcg-store',
    type: 'E-commerce · Trading Cards',
    name: 'Aura TCG Store',
    image: '/images/project-ecommerce.jpg',

    title: 'Aura TCG',
    titleAccent: 'Store',
    category: 'E-commerce · TCG · Retail',

    client: 'Aura TCG',
    city: 'Rengo',
    location: 'Rengo, VI',
    projectType: 'E-commerce + plataforma',
    deliveryTime: '8 semanas',
    package: 'Sistemas a Medida',
    year: '2026',
    status: 'En producción',

    description: [
      'Tienda online con catálogo, pagos y control de inventario. Conectada desde el primer día con la plataforma de torneos del mismo negocio.',
      'Aura TCG vende cartas coleccionables y organiza torneos todas las semanas en Rengo. El catálogo vivía en una planilla, los pedidos en WhatsApp y las inscripciones en un formulario aparte. Cada venta obligaba a repetir datos; cada torneo, a revisar a mano quién había pagado.',
      'La tienda y los torneos son dos productos independientes que comparten backend y un login único (SSO). El jugador compra y compite con la misma cuenta. El equipo administra una sola base de clientes.',
    ],
    challenge:
      'El jugador compraba en un lugar y se inscribía en otro. Dos cuentas, dos contraseñas, dos bases de datos. El equipo corregía a mano lo que el sistema debía resolver solo.',
    solution: [
      'Construimos Aura TCG Store: catálogo, carrito, pagos y control de inventario. Cada carta vendida descuenta stock y queda asociada a la cuenta del jugador.',
      'La tienda se apoya en un backend compartido con Aura Torneos. Un solo registro (SSO) habilita la compra, la inscripción y el historial del jugador. No hay cuentas duplicadas ni datos que se pisen.',
      'Store y Torneos se despliegan por separado. Una campaña nueva en la tienda no toca el sistema de torneos, y una regla nueva en los torneos no obliga a republicar la tienda.',
    ],
    result:
      'Un solo registro para comprar y competir. La tienda y los torneos operan con los mismos datos, sin planillas paralelas ni cuentas duplicadas.',

    mainImage: {
      src: '/images/project-ecommerce.jpg',
      alt: 'Aura TCG Store — tienda online',
      label: 'Tienda',
    },
    thumbnails: [
      { src: '/images/project-ecommerce.jpg', alt: 'Catálogo de cartas', label: 'Catálogo' },
      { src: '/images/project-saas.jpg', alt: 'Cuenta de jugador', label: 'Cuenta' },
      { src: '/images/project-corporate.jpg', alt: 'Proceso de pago', label: 'Pago' },
    ],
    gallery: [
      { src: '/images/project-ecommerce.jpg', alt: 'Vista de la tienda', label: 'Tienda' },
      { src: '/images/project-saas.jpg', alt: 'Panel de cuenta', label: 'Cuenta' },
      { src: '/images/project-branding.jpg', alt: 'Vista mobile', label: 'Mobile' },
    ],

    tech: [
      { name: 'Next.js',       color: '#ffffff' },
      { name: 'TypeScript',    color: '#3178c6' },
      { name: 'PostgreSQL',    color: '#4169e1' },
      { name: 'Prisma',        color: '#ffffff' },
      { name: 'Webpay',        color: '#e31837' },
      { name: 'SSO',           color: '#00F0FF' },
      { name: 'Tailwind',      color: '#38bdf8' },
    ],

    liveUrl: null,
    repoUrl: null,

    prevSlug: null,
    nextSlug: 'aura-tcg-torneos',
  },

  {
    slug: 'aura-tcg-torneos',
    type: 'Plataforma · Torneos',
    name: 'Aura TCG Torneos',
    image: '/images/project-saas.jpg',

    title: 'Aura TCG',
    titleAccent: 'Torneos',
    category: 'Torneos · TCG · Comunidad',

    client: 'Aura TCG',
    city: 'Rengo',
    location: 'Rengo, VI',
    projectType: 'Plataforma web',
    deliveryTime: '6 semanas',
    package: 'Sistemas a Medida',
    year: '2026',
    status: 'En producción',

    description: [
      'Plataforma de gestión de torneos en tiempo real. Emparejamientos automáticos, rankings en vivo y administración de usuarios.',
      'Aura Torneos nació para ordenar los torneos de cartas que antes se armaban en una planilla y un grupo de WhatsApp. Inscripciones, pagos, parejas y resultados vivían en lugares distintos.',
      'Es una plataforma independiente de la tienda, pero comparte su backend y su login. El jugador que compra una carta en Store entra a Torneos con la misma cuenta.',
    ],
    challenge:
      'Los emparejamientos se hacían a mano. Un error en la ronda 3 obligaba a rearmar todo el torneo. Los jugadores preguntaban por su posición por WhatsApp y el organizador respondía uno por uno.',
    solution: [
      'Construimos la gestión del torneo en tiempo real: inscripción de jugadores, generación automática de emparejamientos, carga de resultados y ranking que se actualiza al instante.',
      'La administración de usuarios vive en el mismo backend que la tienda. Un solo registro (SSO) habilita la compra y la inscripción. El organizador ve el estado del torneo desde un panel; el jugador ve su posición sin preguntar.',
      'Torneos puede cambiar sin arrastrar a la tienda. Si una ronda necesita una regla nueva, se toca esa plataforma y el resto sigue igual.',
    ],
    result:
      'Torneos administrados sin planillas ni mensajes sueltos. El jugador usa un solo login para comprar cartas y gestionar sus torneos, sin duplicar datos ni fricción.',

    mainImage: {
      src: '/images/project-saas.jpg',
      alt: 'Aura TCG Torneos — panel de administración',
      label: 'Panel',
    },
    thumbnails: [
      { src: '/images/project-saas.jpg', alt: 'Emparejamientos del torneo', label: 'Rondas' },
      { src: '/images/project-corporate.jpg', alt: 'Ranking en vivo', label: 'Ranking' },
      { src: '/images/project-ecommerce.jpg', alt: 'Inscripción de jugadores', label: 'Inscripción' },
    ],
    gallery: [
      { src: '/images/project-saas.jpg', alt: 'Panel del organizador', label: 'Panel' },
      { src: '/images/project-corporate.jpg', alt: 'Ranking en vivo', label: 'Ranking' },
      { src: '/images/project-ecommerce.jpg', alt: 'Vista mobile', label: 'Mobile' },
    ],

    tech: [
      { name: 'Next.js',       color: '#ffffff' },
      { name: 'TypeScript',    color: '#3178c6' },
      { name: 'Node.js',       color: '#339933' },
      { name: 'PostgreSQL',    color: '#4169e1' },
      { name: 'WebSockets',    color: '#FF6B35' },
      { name: 'SSO',           color: '#00F0FF' },
      { name: 'Tailwind',      color: '#38bdf8' },
    ],

    liveUrl: null,
    repoUrl: null,

    prevSlug: 'aura-tcg-store',
    nextSlug: 'muebles-el-romero',
  },

  {
    slug: 'muebles-el-romero',
    type: 'E-commerce · Retail',
    name: 'Muebles El Romero',
    image: '/images/mueblesromero_inicio_shots_so.webp',

    title: 'Muebles El',
    titleAccent: 'Romero',
    category: 'E-commerce · Retail · Región',

    client: 'Muebles El Romero',
    city: 'Rancagua',
    location: 'Rancagua, VI',
    projectType: 'E-commerce',
    deliveryTime: '6 semanas',
    package: 'Sistemas a Medida',
    year: '2025',
    status: 'En producción',

    description: [
      'Una tienda online que conecta catálogo, pagos y stock. El cliente compra sin llamar y el equipo vende sin fricción.',
      'Muebles El Romero lleva más de 15 años vendiendo en Rancagua. La tienda online les abrió la región sin sumar otro teléfono que atender ni otra planilla que mantener.',
    ],
    challenge:
      'Todo el catálogo dependía del local. Fuera de horario, el cliente no podía ver precios ni disponibilidad, y el equipo respondía las mismas preguntas por WhatsApp todos los días.',
    solution: [
      'Construimos la tienda con catálogo, filtros, carrito y pagos en línea con Webpay y MercadoPago. El stock se descuenta al confirmar la compra, no cuando alguien lo revisa a mano.',
      'El equipo carga productos, precios, fotos y disponibilidad sin depender de un desarrollador. Catálogo, pagos y stock quedan en el mismo panel, así que una venta no obliga a actualizar tres lugares.',
    ],
    result:
      'Más de 80 productos publicados y la primera venta online en la primera semana. La tienda atiende sola mientras el local está cerrado.',

    mainImage: {
      src: '/images/mueblesromero_inicio_shots_so.webp',
      alt: 'Muebles El Romero — tienda online',
      label: 'Tienda',
    },
    thumbnails: [
      { src: '/images/mueblesromero_inicio_shots_so.webp', alt: 'Catálogo de productos', label: 'Catálogo' },
      { src: '/images/project-ecommerce.jpg', alt: 'Detalle de producto', label: 'Producto' },
      { src: '/images/project-saas.jpg', alt: 'Carrito de compras', label: 'Carrito' },
    ],
    gallery: [
      { src: '/images/mueblesromero_inicio_shots_so.webp', alt: 'Página de inicio', label: 'Inicio' },
      { src: '/images/project-ecommerce.jpg', alt: 'Catálogo', label: 'Catálogo' },
      { src: '/images/project-saas.jpg', alt: 'Vista mobile', label: 'Mobile' },
    ],

    tech: [
      { name: 'Next.js',    color: '#ffffff' },
      { name: 'TypeScript', color: '#3178c6' },
      { name: 'Tailwind',   color: '#38bdf8' },
      { name: 'shadcn/ui',  color: '#ffffff' },
      { name: 'Webpay',     color: '#e31837' },
      { name: 'MercadoPago', color: '#00b1ea' },
    ],

    liveUrl: 'https://mueblesromero.cl',
    repoUrl: null,

    prevSlug: 'aura-tcg-torneos',
    nextSlug: 'cecilia-porta',
  },

  {
    slug: 'cecilia-porta',
    type: 'Consultoría · Marca personal',
    name: 'Cecilia Porta',
    image: '/images/project-corporate.jpg',

    title: 'Cecilia',
    titleAccent: 'Porta',
    category: 'Consultoría · Minería · Desarrollo profesional',

    client: 'Cecilia Porta',
    city: 'Santiago',
    location: 'Santiago, RM',
    projectType: 'Sitio profesional',
    deliveryTime: '4 semanas',
    package: 'Webs y Plataformas',
    year: '2026',
    status: 'En producción',

    description: [
      'Un sitio que proyecta autoridad y ordena las consultas desde el primer contacto, sin depender de que el teléfono suene.',
      'Cecilia Porta es consultora en minería, gobierno corporativo y desarrollo profesional. Su trabajo tenía peso, pero el sitio no lo mostraba: la información estaba repartida entre LinkedIn, presentaciones y correos.',
      'Antes de diseñar, definimos la arquitectura de contenidos: qué necesita saber una empresa, en qué orden y con qué nivel de detalle para dar el siguiente paso.',
    ],
    challenge:
      'Su autoridad se explicaba de persona a persona. Quien llegaba por recomendación no encontraba un resumen claro de su experiencia ni una forma ordenada de escribirle.',
    solution: [
      'Construimos un sitio sobrio con su trayectoria, sus áreas de trabajo y un recorrido claro hacia la agenda.',
      'La arquitectura de contenidos separa experiencia, servicios y prueba. Cada sección responde una pregunta distinta y termina en una acción concreta.',
      'El formulario pide el contexto justo: quién escribe, qué necesita y para cuándo. La consulta llega lista para agendar, no para empezar a averiguar.',
    ],
    result:
      'Las consultas llegan ordenadas desde el primer contacto. Su experiencia se entiende sin una llamada previa, incluso cuando ella está en otra reunión.',

    mainImage: {
      src: '/images/project-corporate.jpg',
      alt: 'Cecilia Porta — sitio profesional',
      label: 'Inicio',
    },
    thumbnails: [
      { src: '/images/project-corporate.jpg', alt: 'Presentación profesional', label: 'Inicio' },
      { src: '/images/project-branding.jpg', alt: 'Áreas de trabajo', label: 'Servicios' },
      { src: '/images/project-ecommerce.jpg', alt: 'Formulario de contacto', label: 'Contacto' },
    ],
    gallery: [
      { src: '/images/project-corporate.jpg', alt: 'Página de inicio', label: 'Inicio' },
      { src: '/images/project-branding.jpg', alt: 'Áreas de trabajo', label: 'Servicios' },
      { src: '/images/project-saas.jpg', alt: 'Vista mobile', label: 'Mobile' },
    ],

    tech: [
      { name: 'Next.js',    color: '#ffffff' },
      { name: 'TypeScript', color: '#3178c6' },
      { name: 'Tailwind',   color: '#38bdf8' },
      { name: 'GSAP',       color: '#88ce02' },
      { name: 'Vercel',     color: '#ffffff' },
    ],

    liveUrl: 'https://www.ceciliaporta.cl',
    repoUrl: null,

    prevSlug: 'muebles-el-romero',
    nextSlug: 'cuchadoras',
  },

  {
    slug: 'cuchadoras',
    type: 'Arte · Fondart',
    name: 'Cucháforas',
    image: '/images/cuchaforas_shots_so.webp',

    title: 'Proyecto',
    titleAccent: 'Cucháforas',
    category: 'Artesanía · Comunidad · Fondart',

    client: 'Cucháforas',
    city: 'Rancagua',
    location: 'Rancagua, VI',
    projectType: 'Sitio de proyecto',
    deliveryTime: '3 semanas',
    package: 'Webs y Plataformas',
    year: '2025',
    status: 'Completado',

    description: [
      'Cucháforas es un proyecto de artesanía y memoria colectiva financiado por Fondart. Reúne el trabajo de mujeres artesanas de la región y necesitaba un espacio propio para contar su historia, mostrar sus piezas y coordinar talleres.',
      'La información estaba repartida entre redes sociales y documentos. Quien quería conocer el proyecto o inscribirse en un taller tenía que escribir para preguntar lo básico.',
    ],
    challenge:
      'Un proyecto con respaldo institucional que se veía más pequeño de lo que era. Sin un lugar central, cada consulta dependía de una respuesta manual.',
    solution: [
      'Construimos un sitio claro y sobrio: historia del proyecto, galería de piezas, calendario de talleres y un formulario de contacto ordenado.',
      'El diseño respeta el trabajo de las artesanas. Las fotos y los textos tienen espacio para respirar; la navegación no compite con las piezas.',
    ],
    result:
      'Un sitio que presenta el proyecto como lo que es: una iniciativa cultural con trayectoria. Las inscripciones y consultas llegan por un solo canal.',

    mainImage: {
      src: '/images/cuchaforas_shots_so.webp',
      alt: 'Cucháforas — proyecto de artesanía',
      label: 'Inicio',
    },
    thumbnails: [
      { src: '/images/cuchaforas_shots_so.webp', alt: 'Galería de piezas', label: 'Piezas' },
      { src: '/images/project-branding.jpg', alt: 'Historia del proyecto', label: 'Proyecto' },
      { src: '/images/project-corporate.jpg', alt: 'Talleres', label: 'Talleres' },
    ],
    gallery: [
      { src: '/images/cuchaforas_shots_so.webp', alt: 'Página de inicio', label: 'Inicio' },
      { src: '/images/project-branding.jpg', alt: 'Galería de piezas', label: 'Galería' },
      { src: '/images/project-ecommerce.jpg', alt: 'Vista mobile', label: 'Mobile' },
    ],

    tech: [
      { name: 'Next.js',       color: '#ffffff' },
      { name: 'Tailwind',      color: '#38bdf8' },
      { name: 'GSAP',          color: '#88ce02' },
      { name: 'ScrollTrigger', color: '#88ce02' },
      { name: 'Vercel',        color: '#ffffff' },
    ],

    liveUrl: null,
    repoUrl: null,

    prevSlug: 'cecilia-porta',
    nextSlug: null,
  },
]

// ─── Helpers ─────────────────────────────────────────────────────────────────

/** Retorna un proyecto por slug. Undefined si no existe. */
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find(p => p.slug === slug)
}

/** Retorna todos los slugs — útil para generateStaticParams en Next.js */
export function getAllProjectSlugs(): string[] {
  return projects.map(p => p.slug)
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
