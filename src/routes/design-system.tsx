import { createRoute } from '@tanstack/react-router'
import { DesignSystem } from '../sections/DesignSystem/DesignSystem'
import { rootRoute } from './__root'

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/design-system',
  component: DesignSystem,
})
