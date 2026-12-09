import { createRouter } from '@tanstack/react-router'
import { rootRoute } from './routes/__root'
import { Route as indexRoute } from './routes/index'
import { Route as projetosRoute } from './routes/projetos'
import { Route as contatoRoute } from './routes/contato'
import { Route as sobreMimRoute } from './routes/sobre-mim'
import { Route as jogosRoute } from './routes/jogos'
import { Route as artigosRoute } from './routes/artigos'
import { Route as experimentosRoute } from './routes/experimentos'
import { Route as designSystemRoute } from './routes/design-system'

export const routeTree = rootRoute.addChildren([
  indexRoute,
  projetosRoute,
  contatoRoute,
  sobreMimRoute,
  jogosRoute,
  artigosRoute,
  experimentosRoute,
  designSystemRoute,
])

// A área de conteúdo tem a sua própria barra de rolagem e volta ao topo ao mudar de página.
export const router = createRouter({
  routeTree,
  scrollToTopSelectors: ['window', '#conteudo'],
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
