import { MyLearningDashboard } from '../pages/MyLearningDashboard'
import { createRoute } from '@tanstack/react-router'
import { learnerParentRoute } from '../../routes'

export const learnerDashboardRoutes = [
  createRoute({
    getParentRoute: () => learnerParentRoute,
    path: 'dashboard',
    preload: false,
    component: MyLearningDashboard,
  }),
]
