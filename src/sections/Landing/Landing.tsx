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
 *
 * O fundo decorativo não vive aqui: é uma camada fixa de ecrã inteiro,
 * montada pelo layout raiz, que acompanha o scroll da página e atravessa
 * a barra superior e a navegação lateral, que não têm fundo próprio.
 */
export function Landing() {
  return (
    <div className={styles.landing}>
      <Home />
      <Projects />
      <Games />
      <Articles />
      <Experiments />
    </div>
  )
}
