import { createRoute } from '@tanstack/react-router'
import { mainLayoutRoutes } from '@/layouts/Root/layouts/Public/layouts/Main/routes'
import { setFooter } from '@/stores'
import { TestTeacherProfile } from '../pages/TestTeacherProfile'
import { TestPage } from '../pages/TestPage'

export const testRoutes = [
  createRoute({
    getParentRoute: () => mainLayoutRoutes,
    path: 'test-page',
    component: TestPage,
    beforeLoad: () => {
      setFooter(false)
    },
    onLeave: () => {
      setFooter(true)
    },
  }),
  createRoute({
    getParentRoute: () => mainLayoutRoutes,
    path: 'test-page-2',
    component: TestTeacherProfile,
    beforeLoad: () => {
      setFooter(false)
    },
    onLeave: () => {
      setFooter(true)
    },
  }),
]
