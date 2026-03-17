import { adminParentRoutes } from '@src/modules/Admin/routes'
import { createRoute } from '@tanstack/react-router'
import AdminPanelLayout from '../pages/AdminPanelLayout'
import { setFooter } from '@src/stores'

export const panelLayoutRoute = createRoute({
  getParentRoute: () => adminParentRoutes,
  path: 'panel',
  beforeLoad() {
    setFooter(false)
  },
  onLeave() {
    setFooter(true)
  },
  component: AdminPanelLayout,
})
