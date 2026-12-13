import { useEffect, useRef } from 'react'
import styles from './Starfield.module.css'

interface Star {
  x: number
  y: number
  size: number
  delay: number
  duration: number
}

/**
 * As estrelas do fundo.
 *
 * As posições são percentagens da camada, e não pixels: a camada é de
 * ecrã inteiro, e as estrelas têm de manter a sua distribuição em
 * qualquer viewport.
 *
 * A duração do brilho é longa — de 7 s a 10 s — e cada estrela tem a
 * sua. É o que faz o campo brilhar por vagas, e não em uníssono.
 *
 * São menos estrelas do que a primeira composição da cena: o campo fica
 * presente sem transformar o fundo num céu carregado.
 */
const STARS: Star[] = [
  { x: 6, y: 9, size: 8, delay: 0.4, duration: 7.2 },
  { x: 17, y: 5, size: 12, delay: 2.6, duration: 8.4 },
  { x: 29, y: 14, size: 8, delay: 1.2, duration: 7.8 },
  { x: 42, y: 7, size: 20, delay: 3.4, duration: 9.1 },
  { x: 55, y: 18, size: 8, delay: 0.7, duration: 7.5 },
  { x: 68, y: 6, size: 12, delay: 2.1, duration: 8.8 },
  { x: 79, y: 15, size: 8, delay: 3.8, duration: 7.1 },
  { x: 91, y: 8, size: 12, delay: 1.6, duration: 8.2 },
  { x: 10, y: 28, size: 8, delay: 2.9, duration: 9.4 },
  { x: 24, y: 24, size: 12, delay: 0.9, duration: 7.6 },
  { x: 37, y: 31, size: 8, delay: 3.1, duration: 8.6 },
  { x: 52, y: 26, size: 36, delay: 1.9, duration: 10.2 },
  { x: 64, y: 34, size: 8, delay: 0.3, duration: 7.9 },
  { x: 77, y: 28, size: 12, delay: 2.4, duration: 8.9 },
  { x: 89, y: 36, size: 8, delay: 3.6, duration: 7.3 },
  { x: 5, y: 46, size: 12, delay: 1.4, duration: 9.6 },
  { x: 19, y: 52, size: 8, delay: 2.8, duration: 7.4 },
  { x: 33, y: 45, size: 20, delay: 0.6, duration: 8.1 },
  { x: 46, y: 54, size: 8, delay: 3.3, duration: 9.2 },
  { x: 60, y: 48, size: 12, delay: 1.1, duration: 7.7 },
  { x: 73, y: 55, size: 8, delay: 2.2, duration: 8.5 },
  { x: 85, y: 47, size: 12, delay: 3.9, duration: 9.8 },
  { x: 94, y: 56, size: 8, delay: 0.5, duration: 7.2 },
  { x: 8, y: 63, size: 8, delay: 2.7, duration: 8.3 },
  { x: 21, y: 70, size: 12, delay: 1.8, duration: 9.5 },
  { x: 35, y: 62, size: 8, delay: 0.2, duration: 7.5 },
  { x: 49, y: 72, size: 20, delay: 3.5, duration: 8.7 },
  { x: 63, y: 65, size: 8, delay: 1.3, duration: 7.1 },
  { x: 76, y: 74, size: 12, delay: 2.5, duration: 9.3 },
  { x: 88, y: 67, size: 8, delay: 0.8, duration: 8 },
  { x: 4, y: 80, size: 12, delay: 3.2, duration: 7.6 },
  { x: 16, y: 92, size: 8, delay: 1.5, duration: 9 },
  { x: 30, y: 84, size: 12, delay: 2, duration: 7.4 },
  { x: 44, y: 95, size: 8, delay: 0.4, duration: 8.4 },
  { x: 58, y: 86, size: 20, delay: 3.7, duration: 9.7 },
  { x: 71, y: 94, size: 8, delay: 1, duration: 7.8 },
  { x: 84, y: 88, size: 12, delay: 2.3, duration: 8.6 },
  { x: 96, y: 96, size: 8, delay: 3, duration: 7.3 },
]

export function StarShape({ size }: { size: number }) {
  const half = size / 2
  const inner = size * 0.18

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      <polygon
        points={`${half},0 ${half + inner},${half - inner} ${size},${half} ${half + inner},${half + inner} ${half},${size} ${half - inner},${half + inner} 0,${half} ${half - inner},${half - inner}`}
        fill="currentColor"
      />
    </svg>
  )
}

interface StarfieldProps {
  className?: string
}

export function Starfield({ className }: StarfieldProps) {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = rootRef.current
    if (node === null) {
      return
    }

    const setPaused = (paused: boolean) => {
      node.dataset.paused = paused ? 'true' : 'false'
    }

    const syncVisibility = () => {
      if (document.hidden) {
        setPaused(true)
      }
    }

    const observer =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver((entries) => {
            const entry = entries[0]
            setPaused(!(entry?.isIntersecting ?? false) || document.hidden)
          })

    observer?.observe(node)
    document.addEventListener('visibilitychange', syncVisibility)
    syncVisibility()

    return () => {
      observer?.disconnect()
      document.removeEventListener('visibilitychange', syncVisibility)
    }
  }, [])

  return (
    <div
      ref={rootRef}
      className={className === undefined ? styles.field : `${styles.field} ${className}`}
      aria-hidden="true"
      data-paused="false"
    >
      {STARS.map((star, index) => (
        <span
          key={`${star.x}-${star.y}-${index}`}
          className={styles.star}
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDuration: `${star.duration}s`,
            animationDelay: `${star.delay}s`,
          }}
        >
          <StarShape size={star.size} />
        </span>
      ))}
    </div>
  )
}
