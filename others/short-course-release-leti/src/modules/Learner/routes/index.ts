// CHANGED: Updated to use learnerLayoutRoute instead of mainLayoutRoutes
// Authentication logic moved to layout level, this now just groups the routes
import { learnerDashboardRoutes } from '../Dashboard/routes'
import { learnerAccountRoutes } from '../Account/routes'
import { createRoute } from '@tanstack/react-router'
import { courseDetailsRoutes } from '../CourseDetails/routes'
import { learnerLayoutRoute } from '@/layouts/Root/layouts/Authorized/layouts/Learner/routes'
import { learnerMainRoutes } from '../Main/route'

// CHANGED: Learner parent route now uses learnerLayoutRoute as parent
// Authentication check moved to layout level in learnerLayoutRoute
export const learnerParentRoute = createRoute({
  getParentRoute: () => learnerLayoutRoute,
  path: 'learner',
  shouldReload: false,
})

// CHANGED: Learner routes aggregation remains the same
export const learnerRoutes = [
  learnerParentRoute.addChildren([
    ...learnerMainRoutes,
    ...learnerDashboardRoutes,
    ...learnerAccountRoutes,
    ...courseDetailsRoutes,
  ]),
]
