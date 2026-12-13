import { useEffect, useRef } from 'react'
import { DriftLines } from './DriftLines'
import { Starfield } from './Starfield'
import styles from './Background.module.css'

interface BackgroundProps {
  className?: string
}

/**
 * O fundo decorativo da landing.
 *
 * Vive numa camada fixa, fora da área de conteúdo que rola, e por isso
 * acompanha o scroll em vez de ser arrastado com a secção que o contém.
 *
 * A camada é de ecrã inteiro: as linhas e as estrelas chegam aos limites
 * do ecrã, e não aos limites da coluna de conteúdo. Como a barra superior
 * e a navegação lateral não têm fundo próprio, o desenho passa por baixo
 * delas.
 */
export function Background({ className }: BackgroundProps) {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = rootRef.current

    if (node === null) {
      return
    }

    const content = document.getElementById('conteudo')

    /**
     * O deslocamento da cena.
     *
     * O fundo acompanha o scroll, mas mais devagar do que a página: é o
     * parallax que dá profundidade ao fundo sem competir com o
     * conteúdo. A distância percorrida é limitada a uma fração da
     * altura da janela, para que o desenho não se|esgote ao fim de
     * algumas páginas de scroll.
     */
    const update = () => {
      const offset = content?.scrollTop ?? window.scrollY
      const limit = window.innerHeight * 0.6

      node.style.setProperty('--background-offset', `${Math.min(offset, limit) * -0.35}px`)
    }

    update()

    content?.addEventListener('scroll', update, { passive: true })
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update, { passive: true })

    return () => {
      content?.removeEventListener('scroll', update)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div
      ref={rootRef}
      className={className === undefined ? styles.layer : `${styles.layer} ${className}`}
      aria-hidden="true"
    >
      {/*
       * As estrelas ficam na camada, e não na cena: a sua distribuição é
       * relativa à área visível, e o parallax não as deve empurrar para
       * fora do ecrã.
       */}
      <Starfield />

      {/*
       * As linhas ficam na cena, que é mais alta do que a camada. O
       * deslocamento do parallax não deixa assim a zona de baixo da
       * camada vazia, e a camada recorta o que sobra.
       */}
      <div className={styles.scene}>
        <DriftLines />
      </div>
    </div>
  )
}
