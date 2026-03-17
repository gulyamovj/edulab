// CHANGED: Updated LearnerLayout to work under AuthorizedLayout parent
// This file defines the learner layout and aggregates all learner-specific routes
// LearnerLayout is now a child of AuthorizedLayout instead of directly under rootRoutes
import { createRoute, redirect } from '@tanstack/react-router'
import { LearnerLayout } from '../pages/LearnerLayout'
import { learnerRoutes } from '@src/modules/Learner/routes'
import { ROLES } from '@constants/roles'
import { userInfoApi } from '@src/modules/Auth/api'
import { clearLocalStorage } from '@helpers/storageToken'
import { courseRoutes } from '@/modules/Course/routes'
import { authorizedLayoutRoute } from '@/layouts/Root/layouts/Authorized/routes'
import { lessonRoutes } from '../layouts/Lesson/routes'

// CHANGED: Learner layout route - now child of AuthorizedLayout, parent for all learner routes
export const learnerLayoutRoute = createRoute({
  getParentRoute: () => authorizedLayoutRoute,
  id: 'learnerLayout',
  component: LearnerLayout,
  // CHANGED: Authentication check now handled by AuthorizedLayout, only role check here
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

    if (data) {
      setAuth(data)
      // CHANGED: Redirect teachers away from learner routes
      if (data.roles_map && data.roles_map[ROLES.TEACHER]) {
        throw redirect({ to: '/', replace: true })
      }
    }
  },
})

// CHANGED: Combine learner layout with learner module routes (dashboard, account, course details)
// and lesson routes (course learning experience)
export const pathlessLearnerLayoutRoutes = learnerLayoutRoute.addChildren([
  ...learnerRoutes,
  courseRoutes,
  lessonRoutes, // CHANGED: Added lessonRoutes since only learners take courses
])
