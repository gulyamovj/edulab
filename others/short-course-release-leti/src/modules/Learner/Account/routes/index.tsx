import { LearnerAccount } from '../pages/LearnerAccount'
import { createRoute } from '@tanstack/react-router'
import { learnerParentRoute } from '../../routes'

export const learnerAccountRoutes = [
  createRoute({
    preload: false,
    getParentRoute: () => learnerParentRoute,
    path: 'account',
    component: LearnerAccount,
  }),
]
