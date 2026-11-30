import { createRoute } from '@tanstack/react-router'
import { Experiments } from '../sections/Experiments/Experiments'
import { rootRoute } from './__root'

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/experimentos',
  component: Experiments,
})
