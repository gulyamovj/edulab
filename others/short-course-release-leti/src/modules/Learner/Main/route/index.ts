import { createRoute } from '@tanstack/react-router'
import { learnerParentRoute } from '../../routes'
import LearnerMain from '../pages/LearnerMain'

export const learnerMainRoutes = [
  createRoute({
    getParentRoute: () => learnerParentRoute,
    path: 'main',
    preload: false,
    component: LearnerMain,
    validateSearch(param: { search: string; page?: number }) {
      return param
    },
  }),
]
