import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import { StarShape } from './Starfield'
import styles from './DriftLines.module.css'

interface DriftLinesProps {
  className?: string
}

/**
 * O estilo de uma linha.
 *
 * As propriedades customizadas não entram no tipo de `style` do React, e
 * por isso o objecto é alargado à mão. O alargamento é para
 * `CSSProperties` e não para `any`.
 */
type LineStyle = CSSProperties & {
  '--wave-period'?: string
  '--wave-amplitude'?: string
}

/**
 * O período da onda, em unidades do `viewBox`.
 *
 * A curva repete-se com este período, e o traço desloca-se o mesmo
 * período ao longo do ciclo. Como o caminho é mais largo do que o
 * `viewBox` por um período inteiro, a repetição é exacta e o
 * deslocamento nunca se vê.
 */
const WAVE_PERIOD = 720

/**
 * A largura do `viewBox`, em unidades.
 *
 * É a largura de ecrã de referência mais um período, e é por isso que a
 * curva nunca deixa a região visível.
 */
const VIEWBOX_WIDTH = 3840 + WAVE_PERIOD

/**
 * O número de arcos de cada linha.
 *
 * O caminho tem de ser mais largo do que o `viewBox` por um período
 * inteiro, para que o traço deslocado um período continue a cobrir a
 * região visível até ao fim. São oito arcos, e a diferença para o
 * `viewBox` é de um período.
 */
const WAVE_ARCS = 8

/**
 * A altura do `viewBox`, em unidades.
 *
 * As linhas estão espalhadas por esta altura, e a amplitude da onda de
 * cada uma cabe dentro dela.
 */
const VIEWBOX_HEIGHT = 1080

/**
 * O caminho de uma onda.
 *
 * A curva sobe e desce em arcos de um período, e o caminho é gerado a
 * partir do período e não escrito à mão: é a garantia de que o período
 * do desenho e o do deslocamento são o mesmo número.
 *
 * Cada arco é um cubo de Bézier com um único ponto de inflexão, e o
 * ponto de controlo desce ou sobe consoante o arco. O desenho repete-se
 * a cada período, e o caminho começa e termina à altura de base, para
 * que a curva seja contínua de ponta a ponta.
 */
function wavePath(baseY: number, amplitude: number): string {
  const parts: string[] = [`M ${-WAVE_PERIOD} ${baseY}`]

  for (let index = 0; index < WAVE_ARCS; index += 1) {
    const start = -WAVE_PERIOD + index * WAVE_PERIOD
    const end = start + WAVE_PERIOD
    const direction = index % 2 === 0 ? -1 : 1
    const controlOne = start + WAVE_PERIOD / 6
    const controlTwo = end - WAVE_PERIOD / 6
    const peak = baseY + direction * amplitude

    parts.push(`C ${controlOne} ${peak}, ${controlTwo} ${peak}, ${end} ${baseY}`)
  }

  return parts.join(' ')
}

/**
 * As linhas do fundo.
 *
 * São ondas horizontais, e atravessam o ecrã inteiro: a curva é mais
 * larga do que a camada, e por isso as linhas partem fora do ecrã à
 * esquerda e saem fora do ecrã à direita, em vez de ficarem presas à
 * secção que as contém.
 *
 * O traço desloca-se no eixo horizontal um período inteiro ao longo do
 * ciclo, e a curva repete-se com o mesmo período. O resultado é uma onda
 * que atravessa o ecrã, e não um traço a correr sobre uma linha parada.
 *
 * O deslocamento é lento — de 100 s a 140 s — para que a linha se mova
 * abaixo do limiar em que o movimento se torna notado. Só o olho que
 * esteja a procurar a linha a acompanha.
 */
const LINES = [
  {
    baseY: 180,
    amplitude: 90,
    muted: false,
    opacity: 0.38,
    duration: 132,
    delay: -18,
    rise: 120,
  },
  {
    baseY: 430,
    amplitude: 80,
    muted: true,
    opacity: 0.22,
    duration: 104,
    delay: -62,
    rise: 96,
  },
  {
    baseY: 670,
    amplitude: 100,
    muted: false,
    opacity: 0.3,
    duration: 140,
    delay: -96,
    rise: 136,
  },
  {
    baseY: 890,
    amplitude: 70,
    muted: true,
    opacity: 0.18,
    duration: 118,
    delay: -44,
    rise: 80,
  },
] as const

/**
 * As estrelas que marcam as linhas.
 *
 * Vivem sobre as linhas, e por isso as suas posições são relativas à
 * altura da cena. As alturas são as das linhas: 180, 430, 670 e 890
 * unidades de um `viewBox` de 1080.
 */
const CURVE_STARS = [
  { left: '22%', top: '16.7%', size: 8 },
  { left: '68%', top: '39.8%', size: 10 },
  { left: '41%', top: '62%', size: 8 },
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
      <svg
        className={styles.svg}
        viewBox={`${-WAVE_PERIOD} 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
        preserveAspectRatio="xMidYMid slice"
        focusable="false"
      >
        {LINES.map((line) => {
          const riseStyle: LineStyle = {
            '--wave-amplitude': `${line.rise}px`,
            animationDuration: `${line.duration}s`,
            animationDelay: `${line.delay}s`,
          }

          const lineStyle: LineStyle = {
            animationDuration: `${line.duration}s`,
            animationDelay: `${line.delay}s`,
            opacity: line.opacity,
            '--wave-period': `${WAVE_PERIOD}px`,
          }

          return (
            <g key={line.baseY} className={styles.rise} style={riseStyle}>
              <path
                d={wavePath(line.baseY, line.amplitude)}
                className={line.muted ? `${styles.line} ${styles.muted}` : styles.line}
                style={lineStyle}
              />
            </g>
          )
        })}
      </svg>
      {CURVE_STARS.map((star) => (
        <span key={star.left} className={styles.star} style={{ left: star.left, top: star.top }}>
          <StarShape size={star.size} />
        </span>
      ))}
    </div>
  )
}
