// CHANGED: Restructured to work under PublicLayout parent
// This file now only contains public MainRoute routes (main page, course overview, search)
// MainLayout is now a child of PublicLayout instead of directly under rootRoutes
import { MainLayout } from '../pages/MainLayout'
import { MainPage } from '@/modules/Main/page/MainPage'
import { testRoutes } from '@modules/TestPage/routes'
import { createRoute, redirect } from '@tanstack/react-router'
import { searchRoutes } from '@src/modules/Search/routes'
import { privacyPolicyRoutes } from '@/modules/PrivacyPolicy/routes'
import { MainPendingComponent } from '../components/MainPendingComponent'
import MainCourseOverview from '@/modules/Main/page/MainCourseOverview'
import { definitions } from '@/types/schema'
import { userInfoApi } from '@/modules/Auth/api'
import { ROLES } from '@/constants/roles'
import { courseApi } from '@/modules/Course/api'
import { categoryApi } from '@/modules/Category/api'
import { publicLayoutRoute } from '@/layouts/Root/layouts/Public/routes'

// CHANGED: MainRoute layout - now child of PublicLayout, serves as parent for public/main pages only
export const mainLayoutRoutes = createRoute({
  getParentRoute: () => publicLayoutRoute,
  id: 'mainLayout',
  component: MainLayout,
  // async beforeLoad({ context: { queryClient, auth, setAuth } }) {
  //   if (!auth?.id || !queryClient.getQueryState<definitions['UserInfoDTO']>([userInfoApi.url])?.data) {
  //     // if (!getToken()) {
  //     //   throw redirect({ to: '/login', replace: true })
  //     // }

  //     const res = await queryClient.ensureQueryData({
  //       queryKey: [userInfoApi.url],
  //       queryFn: () =>
  //         userInfoApi('', 'get', {
  //           withCredentials: false,
  //         }).catch((error) => {
  //           if (error?.data?.status > 499) {
  //             setAuth(null)
  //             clearLocalStorage()
  //             queryClient.clear()
  //             throw redirect({ to: '/login', replace: true })
  //           }
  //           throw redirect({ to: '/error', replace: true })
  //         }),
  //     })

  //     if (i18.resolvedLanguage !== res.data.selected_locale) {
  //       i18.changeLanguage(res.data.selected_locale)
  //     }
  //     if (themeSignal.getValue() !== res.data.selected_theme) {
  //       toggleTheme(res.data.selected_theme as 'light' | 'dark')
  //     }
  //     setAuth(res.data)

  //     return { auth: res.data }
  //   }
  // },
})

// CHANGED: Main route - public main page
const mainRoute = createRoute({
  getParentRoute: () => mainLayoutRoutes,
  path: 'main',
  validateSearch: (search): { category?: string | number } | object => {
    return search.category ? { category: search.category } : {}
  },
  async beforeLoad({ context: { queryClient, auth } }) {
    const authInfo = auth || queryClient.getQueryState<definitions['UserInfoDTO']>([userInfoApi.url])?.data

    if (authInfo && authInfo.roles_map && (authInfo.roles_map[ROLES.ADMIN] || authInfo.roles_map[ROLES.SUPER_ADMIN])) {
      throw redirect({ to: '/admin/panel/analytics', replace: true })
    }
    if (authInfo && authInfo.roles_map && authInfo.roles_map[ROLES.TEACHER]) {
      throw redirect({ to: '/teacher/dashboard', replace: true })
    }
    if (authInfo && authInfo.roles_map && authInfo.roles_map[ROLES.STUDENT]) {
      throw redirect({ to: '/learner/main', replace: true, search: { search: '' } })
    }
  },
  async loader({ context: { queryClient, auth }, location }) {
    const authInfo = auth || queryClient.getQueryState<definitions['UserInfoDTO']>([userInfoApi.url])?.data
    if (authInfo) {
      const searchParams = new URLSearchParams(location.search)
      const categoryParam = searchParams.get('category')

      await Promise.all([
        queryClient.ensureQueryData({
          queryKey: ['courses', categoryParam],
          queryFn: () =>
            courseApi('all', 'get', {
              params: categoryParam ? { category_id: categoryParam } : undefined,
            }),
        }),
        queryClient.ensureQueryData({
          queryKey: ['categories'],
          queryFn: () => categoryApi('all', 'get'),
        }),
      ])
    }
  },
  component: MainPage,
  pendingComponent: MainPendingComponent,
})

// CHANGED: Course overview route - public course overview page
const courseOverViewRoute = createRoute({
  getParentRoute: () => mainLayoutRoutes,
  path: 'main/course-overview/$id',
  gcTime: 0,
  validateSearch: (search): { category?: string | number } | object => {
    return search.category ? { category: search.category } : {}
  },
  async beforeLoad({ context: { queryClient, auth } }) {
    const authInfo = auth || queryClient.getQueryState<definitions['UserInfoDTO']>([userInfoApi.url])?.data

    if (authInfo && authInfo.roles_map && authInfo.roles_map[ROLES.TEACHER]) {
      throw redirect({ to: '/teacher/dashboard', replace: true })
    }
  },
  // async loader({ context: { queryClient }, params: { id } }) {
  // queryClient.fetchQuery(publicCourseInfoQuery({ id }))
  // const searchParams = new URLSearchParams(location.search)
  // const categoryParam = searchParams.get('category')
  // await Promise.all([
  //   queryClient.ensureQueryData({
  //     queryKey: ['courses', categoryParam],
  //     queryFn: () =>
  //       courseApi('all', 'get', {
  //         params: categoryParam ? { category_id: categoryParam } : undefined,
  //       }),
  //   }),
  //   queryClient.ensureQueryData({
  //     queryKey: ['categories'],
  //     queryFn: () => categoryApi('all', 'get'),
  //   }),
  // ])
  // },
  component: MainCourseOverview,
  pendingComponent: MainPendingComponent,
})

// CHANGED: MainRoute now only contains public routes (main, course overview, search, course routes)
// Other role-based routes (learner, teacher, admin) are now organized separately
export const pathlessMainLayoutRoutes = mainLayoutRoutes.addChildren([
  mainRoute,
  courseOverViewRoute,
  // courseRoutes,
  searchRoutes,
  privacyPolicyRoutes,
  ...testRoutes,
])
