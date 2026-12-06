import { createRoute } from '@tanstack/react-router'
import { About } from '../sections/About/About'
import { rootRoute } from './__root'

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/sobre-mim',
  component: About,
})
