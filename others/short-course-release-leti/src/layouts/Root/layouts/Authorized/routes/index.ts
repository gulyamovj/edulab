// CHANGED: Created new Authorized route layout configuration
// This file defines the authorized layout and aggregates all authenticated routes (Teacher, Learner, Admin)
import { createRoute, redirect } from '@tanstack/react-router'
import { rootRoutes } from '@/layouts/Root/routes'
import { AuthorizedLayout } from '../pages/AuthorizedLayout'
import { pathlessTeacherLayoutRoutes } from '@/layouts/Root/layouts/Authorized/layouts/Teacher/routes'
import { pathlessLearnerLayoutRoutes } from '@/layouts/Root/layouts/Authorized/layouts/Learner/routes'
import { pathlessAdminLayoutRoutes } from '@/layouts/Root/layouts/Authorized/layouts/Admin/routes'
import { userInfoApi } from '@/modules/Auth/api'
import { clearLocalStorage, getToken } from '@/helpers/storageToken'

// CHANGED: Authorized layout route - parent for all authenticated routes with authentication check
export const authorizedLayoutRoute = createRoute({
  getParentRoute: () => rootRoutes,
  id: 'authorizedLayout',
  component: AuthorizedLayout,
  // CHANGED: Authentication check at authorized layout level
  beforeLoad: async ({ context: { queryClient, setAuth } }) => {
    // Check if user has a token
    if (!getToken()) {
      throw redirect({ to: '/login', replace: true })
    }

    // Verify user authentication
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

    if (data) {
      setAuth(data)
    }
  },
})

// CHANGED: Combine authorized layout with all authenticated route layouts (Teacher, Learner, Admin)
export const pathlessAuthorizedLayoutRoutes = authorizedLayoutRoute.addChildren([
  pathlessTeacherLayoutRoutes,
  pathlessLearnerLayoutRoutes,
  pathlessAdminLayoutRoutes,
])
