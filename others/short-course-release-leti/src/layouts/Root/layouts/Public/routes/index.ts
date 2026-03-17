// CHANGED: Created new Public route layout configuration
// This file defines the public layout and aggregates all public routes (Main layout routes)
import { createRoute } from '@tanstack/react-router'
import { rootRoutes } from '@/layouts/Root/routes'
import { PublicLayout } from '../pages/PublicLayout'
import { pathlessMainLayoutRoutes } from '../layouts/Main/routes'

// CHANGED: Public layout route - parent for all public/unauthenticated routes
export const publicLayoutRoute = createRoute({
  getParentRoute: () => rootRoutes,
  id: 'publicLayout',
  component: PublicLayout,
})

// CHANGED: Combine public layout with main layout routes (main page, course overview, search)
export const pathlessPublicLayoutRoutes = publicLayoutRoute.addChildren([pathlessMainLayoutRoutes])
