import styles from './MediaFrame.module.css'

interface MediaFrameProps {
  src?: string
  alt: string
  className?: string
  aspectRatio?: string
}

export function MediaFrame({ src, alt, className, aspectRatio = '756 / 492' }: MediaFrameProps) {
  const classes = [styles.frame, className].filter(Boolean).join(' ')

  return (
    <div
      className={classes}
      style={{ aspectRatio }}
      data-state="default"
      role={src ? undefined : 'img'}
      aria-label={src ? undefined : alt}
    >
      {src ? <img className={styles.image} src={src} alt={alt} loading="lazy" /> : null}
    </div>
  )
}
