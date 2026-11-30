import { createRoute } from '@tanstack/react-router'
import { Articles } from '../sections/Articles/Articles'
import { rootRoute } from './__root'

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/artigos',
  component: Articles,
})
