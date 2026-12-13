import { createRoute } from '@tanstack/react-router'
import { About } from '../sections/About/About'
import { Family } from '../sections/Family/Family'
import { rootRoute } from './__root'

function SobreMim() {
  return (
    <>
      {/*
       * As duas secções partilham o ecrã e abrem a coluna larga.
       *
       * A coluna larga é a medida que a Família precisa, para que a
       * grelha de cartões tenha duas colunas em vez de quatro. E
       * nenhuma das duas secções ocupa o ecrã inteiro: a apresentação e
       * a família leem-se como uma página só, e não como duas páginas
       * empilhadas com uma altura morta entre elas.
       *
       * As duas secções alinham-se com a barra superior: a margem
       * lateral é a do menu, e o texto começa no mesmo eixo vertical
       * que os links dele.
       */}
      <About width="wide" minHeight="auto" alignWithHeader />
      <Family width="wide" minHeight="auto" alignWithHeader />
    </>
  )
}

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/sobre-mim',
  component: SobreMim,
})
