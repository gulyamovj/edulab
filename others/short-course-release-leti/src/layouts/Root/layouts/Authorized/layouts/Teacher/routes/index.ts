// CHANGED: Updated TeacherLayout to work under AuthorizedLayout parent
// This file defines the teacher layout and aggregates all teacher-specific routes
// TeacherLayout is now a child of AuthorizedLayout instead of directly under rootRoutes
import { createRoute, redirect } from '@tanstack/react-router'
import { TeacherLayout } from '../pages/TeacherLayout'
import { userInfoApi } from '@/modules/Auth/api'
import { clearLocalStorage } from '@/helpers/storageToken'
import { ROLES } from '@/constants/roles'
import { authorizedLayoutRoute } from '@/layouts/Root/layouts/Authorized/routes'
import { pathlessCourseCreateLayout } from '@/modules/CourseCreate/router'
import { teacherDashboardRoute, teacherProfileRoute } from '@/modules/Teacher/routes'
import { teacherAccountRoute } from '@/modules/Teacher/Account/routes'

// CHANGED: Teacher layout route - now child of AuthorizedLayout, parent for all teacher routes
export const teacherLayoutRoute = createRoute({
  getParentRoute: () => authorizedLayoutRoute,
  id: 'teacherLayout',
  component: TeacherLayout,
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
    // CHANGED: Redirect non-teachers away from teacher routes
    if (!(data.roles_map && data.roles_map[ROLES.TEACHER])) {
      throw redirect({ to: '/', replace: true })
    }
  },
})

// CHANGED: Combine teacher layout with teacher module routes (dashboard, profile, course creation)
export const pathlessTeacherLayoutRoutes = teacherLayoutRoute.addChildren([
  teacherDashboardRoute,
  teacherAccountRoute,
  teacherProfileRoute,
  pathlessCourseCreateLayout,
])
