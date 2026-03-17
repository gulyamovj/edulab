import { mainLayoutRoutes } from '@/layouts/Root/layouts/Public/layouts/Main/routes'
import { createRoute } from '@tanstack/react-router'
import Search from '../pages/Search'

export const searchRoutes = createRoute({
  getParentRoute: () => mainLayoutRoutes,
  path: 'search',
  component: Search,
  validateSearch(param: { search: string; page?: number }) {
    return param
  },
})
