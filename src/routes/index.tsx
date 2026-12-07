import { createRoute } from '@tanstack/react-router'
import { Landing } from '../sections/Landing/Landing'
import { rootRoute } from './__root'

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Landing,
})
