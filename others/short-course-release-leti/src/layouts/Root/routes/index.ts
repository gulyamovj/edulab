// CHANGED: Restructured RootRouter to organize routes into three main layouts
// Now uses three main route layouts: PublicLayout, SignUpLayout, and AuthorizedLayout
import { QueryClient } from '@tanstack/react-query'
import { queryClient } from '@utils'
import { Root } from '@/layouts/Root/pages/Root'
import { ErrorBoundary } from '@src/components'
import { createRouter, createRoute, createRootRouteWithContext, redirect } from '@tanstack/react-router'
import { definitions } from '@schema'
import { ErrorPage } from '@new_components'
import { ErrorPage404 } from '@src/new_components/custom/ErrorPage/ErrorPage404'
import { pathlessPublicLayoutRoutes } from '@/layouts/Root/layouts/Public/routes'
import { pathlessSignUpLayoutRoutes } from '@/layouts/Root/layouts/SignUp/routes'
import { pathlessAuthorizedLayoutRoutes } from '@/layouts/Root/layouts/Authorized/routes'
import { IndexPage } from '../pages/RootIndexPage'
import { clearLocalStorage, getToken } from '@/helpers/storageToken'
import { userInfoApi } from '@/modules/Auth/api'
import i18 from '@lib/i18n/i18-next'
import { themeSignal, toggleTheme } from '@/context/ThemeContext'

/**
 * ATTENTION!
 * Do not create a child route inside `.addChildren` method of a parent route, otherwise `@tanstack/react-router` type inference will die🤦‍♂️. Instead, first create a child route and assign it to a variable and then put the variable inside `.addChildren`.
 *
 * @example
 * const parentRoute = createRoute({
    path: 'parent',
  })
 * const childRoute = createRoute({
  getParentRoute: () => parentRoute,
  path: 'child',
  component: ChildPage,
  })
  const parentRoutes = parentRoute.addChildren([childRoute])
 */

export type RouteCtxType = {
  auth: definitions['UserInfoDTO'] | null
  setAuth: (value: definitions['UserInfoDTO'] | null) => void
  queryClient: QueryClient
}

export const rootRoutes = createRootRouteWithContext<RouteCtxType>()({
  component: Root,
  errorComponent: ErrorBoundary,
  /**
   * When `false` - `loader` func will run only once
   */
  notFoundComponent: ErrorPage404,
})

// const indexRoute = createRoute({
//   getParentRoute: () => rootRoutes,
//   path: '/',
//   component: IndexPage,
// })

const indexRoute = createRoute({
  getParentRoute: () => rootRoutes,
  path: '/',
  async beforeLoad({ context: { queryClient, auth, setAuth } }) {
    if (!auth?.id || !queryClient.getQueryState<definitions['UserInfoDTO']>([userInfoApi.url])?.data) {
      if (!getToken()) {
        throw redirect({ to: '/main', replace: true })
      }

      const res = await queryClient.ensureQueryData({
        queryKey: [userInfoApi.url],
        queryFn: () =>
          userInfoApi('', 'get', {
            withCredentials: false,
          }).catch((error) => {
            if (error?.data?.status > 499) {
              setAuth(null)
              clearLocalStorage()
              queryClient.clear()
              throw redirect({ to: '/login', replace: true })
            }
            throw redirect({ to: '/error', replace: true })
          }),
      })

      if (i18.resolvedLanguage !== res.data.selected_locale) {
        i18.changeLanguage(res.data.selected_locale)
      }
      if (themeSignal.getValue() !== res.data.selected_theme) {
        toggleTheme(res.data.selected_theme as 'light' | 'dark')
      }
      setAuth(res.data)

      return { auth: res.data }
    }
  },
  loader: ({ context: { auth } }) => ({ auth }),
  component: IndexPage,
})

const errorPageRoute = createRoute({
  getParentRoute: () => rootRoutes,
  path: 'error',
  component: ErrorPage,
})

// CHANGED: RootRouter now organized with three main layout groups:
// - PublicLayout: Public routes (main page, course overview, search) - wraps MainRoute
// - SignUpLayout: Authentication routes (login, sign-up, password reset)
// - AuthorizedLayout: All authenticated routes (Teacher, Learner, Admin layouts)
const routeTree = rootRoutes.addChildren([
  indexRoute,
  pathlessPublicLayoutRoutes, // PublicLayout - contains MainRoute
  pathlessSignUpLayoutRoutes, // SignUpLayout - authentication routes
  pathlessAuthorizedLayoutRoutes, // AuthorizedLayout - contains Teacher, Learner, Admin routes
  errorPageRoute,
])

export const router = createRouter({
  routeTree,
  notFoundMode: 'root',
  context: {
    auth: null,
    setAuth: undefined!,
    queryClient,
  },
  defaultOnCatch(error) {
    console.error('Error', error)
  },
})

router.subscribe('onResolved', (onResolved) => {
  console.groupCollapsed('ROUTER')
  console.log(onResolved)
  console.groupEnd()
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
