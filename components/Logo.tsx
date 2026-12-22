import type { CSSProperties } from 'react'

type LogoVariant = 'cyan' | 'amber'
type LogoTone = 'dark' | 'light'

type LogoProps = {
  /** Variante de color del lado derecho y del 8. La web usa siempre cyan. */
  variant?: LogoVariant
  /** Fondo sobre el que se apoya el logo. */
  tone?: LogoTone
  /** Alto del isotipo en px. El lockup completo mide ~4x este alto. */
  height?: number
  /** Solo isotipo (para tamaños menores al mínimo del logotipo horizontal). */
  symbolOnly?: boolean
  /** Nombre accesible. Si se omite, el logo se considera decorativo. */
  title?: string
  className?: string
}

const TONES: Record<
  LogoTone,
  { hexagon: string; wordmark: string; divider: string }
> = {
  dark: {
    hexagon: 'var(--hex-white)',
    wordmark: 'var(--hex-white)',
    divider: 'rgba(245, 245, 245, 0.12)',
  },
  light: {
    hexagon: 'var(--hex-black)',
    wordmark: 'var(--hex-black)',
    divider: 'rgba(10, 10, 10, 0.12)',
  },
}

// Proporciones tomadas del lockup vectorial del brand book v2.0:
// R = 40, hexágono 2.084R de alto, aristas al 74% del radio,
// trazo del hexágono 0.084R, aristas 0.0799R, lado acentuado 0.1051R.
const SYMBOL_VIEWBOX = '7.6 2.2 73.3 83.6'
const SYMBOL_ASPECT = 73.3 / 83.6

export function Logo({
  variant = 'cyan',
  tone = 'dark',
  height = 36,
  symbolOnly = false,
  title,
  className,
}: LogoProps) {
  const palette = TONES[tone]
  const accentOnDark = variant === 'cyan' ? 'var(--hex-cyan)' : 'var(--hex-amber)'
  const accentSide =
    tone === 'dark'
      ? accentOnDark
      : variant === 'cyan'
        ? 'var(--hex-cyan-dark)'
        : 'var(--hex-amber)'
  // En fondo claro el 8 va siempre en ámbar, según el manual.
  const accentFill = tone === 'dark' ? accentOnDark : 'var(--hex-amber)'

  const symbolWidth = Math.round(height * SYMBOL_ASPECT * 100) / 100
  const fontSize = Math.round(height * 0.317 * 100) / 100

  const style = {
    '--logo-h': `${height}px`,
  } as CSSProperties

  return (
    <span
      className={`inline-flex shrink-0 items-center whitespace-nowrap ${className ?? ''}`}
      style={style}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <svg
        viewBox={SYMBOL_VIEWBOX}
        width={symbolWidth}
        height={height}
        fill="none"
        aria-hidden="true"
        className="block shrink-0"
      >
        <polygon
          points="44,4 78.641,24 78.641,64 44,84 9.359,64 9.359,24"
          stroke={palette.hexagon}
          strokeWidth="3.363"
          strokeLinejoin="round"
        />
        <path
          d="M44 44 L18.366 29.2 M44 44 L69.634 29.2 M44 44 L44 73.6"
          stroke="var(--hex-amber)"
          strokeWidth="3.195"
          strokeLinecap="round"
        />
        <path
          d="M78.641 24 L78.641 64"
          stroke={accentSide}
          strokeWidth="4.204"
          strokeLinecap="round"
        />
      </svg>

      {!symbolOnly && (
        <>
          <span
            aria-hidden="true"
            className="shrink-0"
            style={{
              width: 1,
              height: 'calc(var(--logo-h) * 0.72)',
              marginLeft: 'calc(var(--logo-h) * 0.25)',
              marginRight: 'calc(var(--logo-h) * 0.21)',
              backgroundColor: palette.divider,
            }}
          />
          <span
            className="inline-flex items-baseline"
            style={{
              fontFamily: 'var(--font-sans)',
              fontWeight: 800,
              fontSize,
              lineHeight: 1,
              letterSpacing: '0.22em',
              color: palette.wordmark,
              gap: '0.42em',
            }}
          >
            <span style={{ marginRight: '-0.22em' }}>HEXAGONO</span>
            <span style={{ color: accentFill, marginRight: '-0.22em' }}>8</span>
          </span>
        </>
      )}
    </span>
  )
}
