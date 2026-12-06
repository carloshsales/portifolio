import { createRoute, redirect } from '@tanstack/react-router'
import { rootRoute } from './__root'

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/jogos',
  beforeLoad: () => {
    throw redirect({ to: '/', hash: 'jogos' })
  },
})
