import { Logo } from '../../components/Logo'
import { Articles } from '../Articles/Articles'
import { Experiments } from '../Experiments/Experiments'
import { Games } from '../Games/Games'
import { Home } from '../Home/Home'
import { Projects } from '../Projects/Projects'
import styles from './Landing.module.css'

/**
 * A landing page: as cinco secções do portfólio, por âncora.
 *
 * A identidade da landing — o `h1` com o nome do perfil — é o título da
 * secção `#inicio`, que é a primeira das cinco. A página continua a ter um
 * único `h1`, como exige a secção 13.2 de `design.md`.
 */
export function Landing() {
  return (
    <div className={styles.landing}>
      {/*
       * A marca visual da identidade. O logo é decorativo: o nome
       * completo é o texto do `h1` da secção `#inicio`, e as iniciais não
       * são anunciadas.
       */}
      <Logo className={styles.logo} />

      <Home />
      <Projects />
      <Games />
      <Articles />
      <Experiments />
    </div>
  )
}
