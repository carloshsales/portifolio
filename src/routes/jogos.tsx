import { createRoute } from '@tanstack/react-router'
import { Games } from '../sections/Games/Games'
import { rootRoute } from './__root'

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/jogos',
  component: Games,
})
