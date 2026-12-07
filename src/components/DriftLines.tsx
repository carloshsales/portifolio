import { useEffect, useRef } from 'react'
import styles from './DriftLines.module.css'

interface DriftLinesProps {
  className?: string
}

const LINES = [
  { d: 'M-10 80 C 180 40, 320 140, 520 70 S 860 120, 1100 60', duration: 72, delay: 0 },
  { d: 'M-20 220 C 160 260, 360 180, 560 240 S 900 200, 1120 260', duration: 95, delay: -18 },
  { d: 'M-10 360 C 220 320, 340 420, 600 340 S 860 420, 1110 360', duration: 118, delay: -42 },
  { d: 'M-30 520 C 200 560, 420 480, 640 540 S 920 500, 1140 560', duration: 84, delay: -30 },
] as const

export function DriftLines({ className }: DriftLinesProps) {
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
      className={className === undefined ? styles.wrap : `${styles.wrap} ${className}`}
      aria-hidden="true"
      data-paused="false"
    >
      <svg className={styles.svg} viewBox="0 0 1080 640" preserveAspectRatio="xMidYMid slice">
        {LINES.map((line, index) => (
          <path
            key={line.d}
            d={line.d}
            className={styles.line}
            style={{
              animationDuration: `${line.duration}s`,
              animationDelay: `${line.delay}s`,
              opacity: 0.35 - index * 0.04,
            }}
          />
        ))}
      </svg>
    </div>
  )
}
