import styles from './PhotoFrame.module.css'

interface PhotoFrameProps {
  src: string
  alt: string
  width: number
  height: number
  className?: string
}

/**
 * A moldura da fotografia, com o tratamento cinematográfico.
 *
 * O efeito é feito com camadas de CSS sobre a mesma imagem, e não com
 * uma imagem editada. O ficheiro original não é tocado, e qualquer
 * imagem que passe por aqui recebe o tratamento.
 *
 * O tratamento só é activo no tema Game. No tema Comum, a fotografia fica
 * como está, e a moldura é a circular com a borda na cor de destaque.
 */
export function PhotoFrame({ src, alt, width, height, className }: PhotoFrameProps) {
  return (
    <div className={className === undefined ? styles.frame : `${styles.frame} ${className}`}>
      <img
        src={src}
        alt={alt}
        className={styles.photo}
        width={width}
        height={height}
        draggable={false}
      />

      {/*
       * As camadas do efeito cinematográfico. São pseudo-elementos e
       * gradientes, e por isso não há ficheiro de imagem para carregar.
       */}
      <span className={styles.lighting} aria-hidden="true" />
      <span className={styles.warmth} aria-hidden="true" />
      <span className={styles.grain} aria-hidden="true" />
      <span className={styles.vignette} aria-hidden="true" />
    </div>
  )
}
