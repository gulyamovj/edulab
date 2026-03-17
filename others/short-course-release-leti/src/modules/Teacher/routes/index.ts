// CHANGED: Updated to use teacherLayoutRoute instead of mainLayoutRoutes
// Teacher routes now have their own dedicated layout
import { createRoute } from '@tanstack/react-router'
import { TeacherProfile } from '../Profile/pages/TeacherProfile'
import { TeachersDashboard } from '../Dashboard/pages/TeachersDashboard'
import { setFooter } from '@stores'
import { teacherLayoutRoute } from '@/layouts/Root/layouts/Authorized/layouts/Teacher/routes'

type T = {
  [x: string]: unknown
  search?: string
  size?: number
  page?: number
  course?: string | number
  last_activity_from?: string | number
  last_activity_to?: string | number
  days_left_from?: string | number
  days_left_to?: string | number
  // status?: string
  // role?: string
  // department?: string
}

// CHANGED: Teacher routes now use teacherLayoutRoute as parent instead of mainLayoutRoutes
export const teacherDashboardRoute = createRoute({
  getParentRoute: () => teacherLayoutRoute,
  path: 'teacher/dashboard',
  component: TeachersDashboard,
  validateSearch: (param: T): T => {
    return param
  },
  beforeLoad() {
    setFooter(false)
  },
  onLeave() {
    setFooter(true)
  },
})

export const teacherProfileRoute = createRoute({
  getParentRoute: () => teacherLayoutRoute,
  path: 'teacher/profile',
  component: TeacherProfile,
})
