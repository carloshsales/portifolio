import { useEffect, useRef } from 'react'
import styles from './Starfield.module.css'

interface Star {
  x: number
  y: number
  size: number
  delay: number
  duration: number
  opacity: number
}

const STARS: Star[] = [
  { x: 4, y: 8, size: 8, delay: 0.2, duration: 3.2, opacity: 0.7 },
  { x: 12, y: 18, size: 12, delay: 1.1, duration: 4.8, opacity: 0.5 },
  { x: 18, y: 6, size: 8, delay: 2.4, duration: 3.6, opacity: 0.8 },
  { x: 26, y: 22, size: 20, delay: 0.6, duration: 5.4, opacity: 0.45 },
  { x: 33, y: 10, size: 8, delay: 3.1, duration: 4.1, opacity: 0.6 },
  { x: 41, y: 16, size: 12, delay: 1.8, duration: 3.8, opacity: 0.75 },
  { x: 48, y: 4, size: 36, delay: 0.9, duration: 5.8, opacity: 0.35 },
  { x: 56, y: 20, size: 8, delay: 2.9, duration: 4.4, opacity: 0.65 },
  { x: 63, y: 12, size: 12, delay: 1.4, duration: 3.3, opacity: 0.55 },
  { x: 71, y: 26, size: 8, delay: 0.3, duration: 5.1, opacity: 0.7 },
  { x: 78, y: 7, size: 20, delay: 2.2, duration: 4.9, opacity: 0.4 },
  { x: 85, y: 18, size: 8, delay: 3.6, duration: 3.5, opacity: 0.8 },
  { x: 92, y: 10, size: 12, delay: 1.0, duration: 4.6, opacity: 0.6 },
  { x: 7, y: 34, size: 12, delay: 2.7, duration: 5.2, opacity: 0.5 },
  { x: 15, y: 44, size: 8, delay: 0.5, duration: 3.9, opacity: 0.75 },
  { x: 23, y: 38, size: 20, delay: 1.9, duration: 4.7, opacity: 0.35 },
  { x: 31, y: 48, size: 8, delay: 3.3, duration: 3.4, opacity: 0.65 },
  { x: 39, y: 32, size: 12, delay: 0.8, duration: 5.6, opacity: 0.55 },
  { x: 47, y: 42, size: 8, delay: 2.1, duration: 4.2, opacity: 0.7 },
  { x: 54, y: 36, size: 36, delay: 1.6, duration: 6.0, opacity: 0.3 },
  { x: 62, y: 46, size: 8, delay: 3.8, duration: 3.7, opacity: 0.8 },
  { x: 69, y: 30, size: 12, delay: 0.1, duration: 4.5, opacity: 0.6 },
  { x: 76, y: 40, size: 8, delay: 2.5, duration: 5.0, opacity: 0.5 },
  { x: 84, y: 34, size: 20, delay: 1.3, duration: 3.6, opacity: 0.45 },
  { x: 91, y: 48, size: 8, delay: 3.0, duration: 4.8, opacity: 0.7 },
  { x: 5, y: 58, size: 8, delay: 1.7, duration: 4.3, opacity: 0.6 },
  { x: 13, y: 66, size: 12, delay: 0.4, duration: 5.5, opacity: 0.5 },
  { x: 21, y: 54, size: 8, delay: 2.8, duration: 3.8, opacity: 0.75 },
  { x: 29, y: 72, size: 20, delay: 1.2, duration: 4.9, opacity: 0.4 },
  { x: 37, y: 60, size: 8, delay: 3.4, duration: 3.2, opacity: 0.65 },
  { x: 45, y: 68, size: 12, delay: 0.7, duration: 5.3, opacity: 0.55 },
  { x: 53, y: 56, size: 8, delay: 2.0, duration: 4.0, opacity: 0.7 },
  { x: 61, y: 74, size: 36, delay: 1.5, duration: 5.9, opacity: 0.3 },
  { x: 68, y: 62, size: 8, delay: 3.7, duration: 3.5, opacity: 0.8 },
  { x: 75, y: 70, size: 12, delay: 0.2, duration: 4.6, opacity: 0.6 },
  { x: 83, y: 58, size: 8, delay: 2.6, duration: 5.1, opacity: 0.5 },
  { x: 90, y: 66, size: 20, delay: 1.1, duration: 3.9, opacity: 0.45 },
  { x: 9, y: 82, size: 12, delay: 3.2, duration: 4.4, opacity: 0.55 },
  { x: 17, y: 90, size: 8, delay: 0.6, duration: 5.7, opacity: 0.7 },
  { x: 25, y: 78, size: 8, delay: 2.3, duration: 3.6, opacity: 0.65 },
  { x: 34, y: 86, size: 20, delay: 1.8, duration: 4.8, opacity: 0.4 },
  { x: 42, y: 94, size: 8, delay: 3.9, duration: 3.3, opacity: 0.75 },
  { x: 50, y: 80, size: 12, delay: 0.9, duration: 5.4, opacity: 0.5 },
  { x: 58, y: 88, size: 8, delay: 2.4, duration: 4.1, opacity: 0.7 },
  { x: 66, y: 92, size: 36, delay: 1.0, duration: 6.0, opacity: 0.28 },
  { x: 74, y: 84, size: 8, delay: 3.5, duration: 3.7, opacity: 0.8 },
  { x: 82, y: 96, size: 12, delay: 0.3, duration: 4.7, opacity: 0.6 },
  { x: 89, y: 86, size: 8, delay: 2.1, duration: 5.2, opacity: 0.55 },
  { x: 96, y: 92, size: 20, delay: 1.4, duration: 4.0, opacity: 0.45 },
  { x: 2, y: 24, size: 8, delay: 2.9, duration: 3.4, opacity: 0.6 },
  { x: 10, y: 52, size: 12, delay: 1.6, duration: 5.0, opacity: 0.5 },
  { x: 20, y: 96, size: 8, delay: 0.8, duration: 4.2, opacity: 0.7 },
  { x: 36, y: 2, size: 12, delay: 3.3, duration: 3.8, opacity: 0.55 },
  { x: 52, y: 28, size: 8, delay: 1.9, duration: 5.5, opacity: 0.65 },
  { x: 64, y: 52, size: 20, delay: 0.5, duration: 4.6, opacity: 0.35 },
  { x: 72, y: 14, size: 8, delay: 2.7, duration: 3.1, opacity: 0.75 },
  { x: 86, y: 44, size: 12, delay: 1.2, duration: 5.8, opacity: 0.5 },
  { x: 94, y: 74, size: 8, delay: 3.6, duration: 4.3, opacity: 0.7 },
  { x: 44, y: 76, size: 12, delay: 0.0, duration: 3.9, opacity: 0.55 },
  { x: 28, y: 14, size: 8, delay: 2.2, duration: 5.3, opacity: 0.6 },
]

function StarShape({ size }: { size: number }) {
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
            opacity: star.opacity,
            animationDuration: `${star.duration}s, ${120 + (index % 5) * 6}s`,
            animationDelay: `${star.delay}s, ${-(index * 1.7)}s`,
          }}
        >
          <StarShape size={star.size} />
        </span>
      ))}
    </div>
  )
}
