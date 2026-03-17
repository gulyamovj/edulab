// CHANGED: Updated AdminLayout to work under AuthorizedLayout parent
// This file defines the admin layout and aggregates all admin-specific routes
// AdminLayout is now a child of AuthorizedLayout instead of directly under rootRoutes
import { createRoute, redirect } from '@tanstack/react-router'
import { AdminLayout } from '../pages/AdminLayout'
import { adminRoutes } from '@src/modules/Admin/routes'
import { ROLES } from '@/constants/roles'
import { userInfoApi } from '@/modules/Auth/api'
import { clearLocalStorage } from '@/helpers/storageToken'
import { authorizedLayoutRoute } from '@/layouts/Root/layouts/Authorized/routes'

// CHANGED: Admin layout route - now child of AuthorizedLayout, parent for all admin routes
export const adminLayoutRoute = createRoute({
  getParentRoute: () => authorizedLayoutRoute,
  id: 'adminLayout',
  component: AdminLayout,
  beforeLoad: async ({ context: { queryClient, setAuth } }) => {
    const { data } = await queryClient.ensureQueryData({
      queryKey: [userInfoApi.url],
      queryFn: () =>
        userInfoApi('', 'get', {
          withCredentials: false,
        }).catch((error) => {
          if (error?.data?.status > 499) {
            queryClient.clear()
            setAuth(null)
            clearLocalStorage()
            throw redirect({ to: '/login', replace: true })
          }
          throw redirect({ to: '/error', replace: true })
        }),
    })
    // CHANGED: Redirect teachers away from admin routes
    if (data.roles_map && data.roles_map[ROLES.TEACHER]) {
      throw redirect({ to: '/', replace: true })
    }
  },
})

// CHANGED: Combine admin layout with admin module routes (panel, analytics, user management, etc.)
export const pathlessAdminLayoutRoutes = adminLayoutRoute.addChildren([...adminRoutes])
