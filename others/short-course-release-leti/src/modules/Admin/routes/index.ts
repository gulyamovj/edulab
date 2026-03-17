// CHANGED: Updated to use adminLayoutRoute instead of mainLayoutRoutes
// Admin routes now have their own dedicated layout hierarchy
import { createRoute } from '@tanstack/react-router'
import LearningAnalytics from '../panels/Analytics/components/LearningAnalytics'
import UserManagement from '../panels/UserManagement/components/UserManagement'
import AdminPanelCourses from '../panels/Courses/components/AdminPanelCourses'
import AdminPanelPayments from '../panels/Payments/components/AdminPanelPayments'
import AdminPanelCategories from '../panels/Categories/components/AdminPanelCategories'
import AdminPanelTags from '../panels/Tags/components/AdminPanelTags'
import { adminLayoutRoute } from '@/layouts/Root/layouts/Authorized/layouts/Admin/routes'
import { panelLayoutRoute } from '@/layouts/Root/layouts/Authorized/layouts/Admin/layouts/AdminPanel/routes'
import AdminPanelEnrollmentRequests from '../panels/EnrollmentRequests/components/AdminPanelEnrollmentRequests'

type T = {
  [x: string]: unknown
  search?: string
  size?: number
  page?: number
  status?: string
  course?: string
  role?: string
  department?: string
}

// CHANGED: Admin parent route now uses adminLayoutRoute as parent instead of mainLayoutRoutes
export const adminParentRoutes = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: 'admin',
})

const analyticsRoute = createRoute({
  getParentRoute: () => panelLayoutRoute,
  path: 'analytics',
  preload: false,
  component: LearningAnalytics,
  validateSearch: (param: T): T => {
    return param
  },
})

const userManagementRoute = createRoute({
  getParentRoute: () => panelLayoutRoute,
  path: 'user-management',
  preload: false,
  component: UserManagement,
  validateSearch: (param: T): T => {
    return param
  },
})

const enrollmentRequestsRoute = createRoute({
  getParentRoute: () => panelLayoutRoute,
  path: 'enrollment-requests',
  preload: false,
  component: AdminPanelEnrollmentRequests,
  validateSearch: (param: T): T => {
    return param
  },
})

const coursesRoute = createRoute({
  getParentRoute: () => panelLayoutRoute,
  path: 'courses',
  preload: false,
  component: AdminPanelCourses,
  validateSearch: (param: T): T => {
    return param
  },
})

const paymentsRoute = createRoute({
  getParentRoute: () => panelLayoutRoute,
  path: 'payments',
  preload: false,
  component: AdminPanelPayments,
  validateSearch: (param: T): T => {
    return param
  },
})

const categoriesRoute = createRoute({
  getParentRoute: () => panelLayoutRoute,
  path: 'categories',
  preload: false,
  component: AdminPanelCategories,
  validateSearch: (param: T): T => {
    return param
  },
})

const tagsRoute = createRoute({
  getParentRoute: () => panelLayoutRoute,
  path: 'tags',
  preload: false,
  component: AdminPanelTags,
  validateSearch: (param: T): T => {
    return param
  },
})

const panelRoutes = panelLayoutRoute.addChildren([
  analyticsRoute,
  userManagementRoute,
  enrollmentRequestsRoute,
  coursesRoute,
  paymentsRoute,
  categoriesRoute,
  tagsRoute,
])

// CHANGED: Export as array for consistency with other route modules
export const adminRoutes = [adminParentRoutes.addChildren([panelRoutes])]
