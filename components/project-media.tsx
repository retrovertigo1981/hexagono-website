import Image from 'next/image'
import type { ProjectImage } from '@/data/projects'

type PlaceholderTone = 'amber' | 'cyan' | 'neutral'

interface ProjectMediaProps {
  image: ProjectImage
  projectName: string
  className?: string
  sizes?: string
  priority?: boolean
  /** object-contain en galerías; object-cover en cards y hero. */
  contain?: boolean
  /** Versión reducida para thumbnails pequeños. */
  compact?: boolean
  tone?: PlaceholderTone
}

const TONE_GRADIENT: Record<PlaceholderTone, string> = {
  amber: 'from-primary/[0.09] via-transparent to-transparent',
  cyan: 'from-accent/[0.08] via-transparent to-transparent',
  neutral: 'from-white/[0.05] via-transparent to-transparent',
}

/**
 * Renderiza una imagen del proyecto o un placeholder diseñado.
 * Mientras `image.src` sea null, el slot queda visible con su etiqueta.
 */
export function ProjectMedia({
  image,
  projectName,
  className = '',
  sizes = '(max-width: 768px) 100vw, 50vw',
  priority = false,
  contain = false,
  compact = false,
  tone = 'amber',
}: ProjectMediaProps) {
  if (image.src) {
    return (
      <div className={`relative h-full w-full overflow-hidden ${className}`}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority={priority}
          className={contain ? 'object-contain' : 'object-cover'}
          sizes={sizes}
        />
      </div>
    )
  }

  if (compact) {
    return (
      <div
        role="img"
        aria-label={`${image.label} — ${projectName}. Imagen pendiente.`}
        className={`relative h-full w-full overflow-hidden bg-[#0d0d0d] ${className}`}
        data-placeholder="true"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.03) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 px-2 text-center">
          <span aria-hidden="true" className="text-[1.3rem] leading-none text-white/[0.07]">
            ⬡
          </span>
          <span className="font-mono text-[7px] uppercase leading-[1.3] tracking-[0.14em] text-white/25">
            {image.label}
          </span>
        </div>
      </div>
    )
  }

  return (
    <div
      role="img"
      aria-label={`${image.label} — ${projectName}. Imagen pendiente.`}
      className={`relative h-full w-full overflow-hidden bg-[#0d0d0d] ${className}`}
      data-placeholder="true"
    >
      {/* Retícula técnica */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px)',
          backgroundSize: '42px 42px',
        }}
      />

      {/* Acento de color */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-gradient-to-br ${TONE_GRADIENT[tone]}`}
      />

      {/* Hexágono central */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center"
      >
        <span className="text-[2.8rem] leading-none text-white/[0.07]">⬡</span>
      </div>

      {/* Etiqueta del slot, arriba para no chocar con el overlay */}
      <div className="absolute inset-x-0 top-0 flex flex-col items-center gap-1.5 px-6 pt-7 text-center">
        <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-white/30">
          {image.label}
        </span>
        <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-white/15">
          Imagen pendiente
        </span>
      </div>

      {/* Nombre del proyecto */}
      <span className="absolute bottom-3 right-4 font-mono text-[8px] uppercase tracking-[0.18em] text-white/15">
        {projectName}
      </span>

      {/* Esquinas */}
      <span aria-hidden="true" className="absolute left-3 top-3 h-3 w-3 border-l border-t border-white/10" />
      <span aria-hidden="true" className="absolute right-3 top-3 h-3 w-3 border-r border-t border-white/10" />
      <span aria-hidden="true" className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-white/10" />
      <span aria-hidden="true" className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-white/10" />
    </div>
  )
}
