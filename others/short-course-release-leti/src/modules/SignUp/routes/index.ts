import { SignIn } from '@src/modules/SignUp/pages/SignIn'
import { createRoute, redirect } from '@tanstack/react-router'
import { userInfoApi } from '@src/modules/Auth/api'
import i18 from '@lib/i18n/i18-next'
import { themeSignal, toggleTheme } from '@src/context/ThemeContext'
import { clearLocalStorage } from '@helpers/storageToken'
import Step1 from '../pages/ForgotPasswordPages/Step1'
import { SignUpLayout } from '../../../layouts/Root/layouts/SignUp/pages/SignUpLayout'
import Step2 from '../pages/ForgotPasswordPages/Step2'
import Step3 from '../pages/ForgotPasswordPages/Step3'
import Step4 from '../pages/ForgotPasswordPages/Step4'
import { signUpLayoutRoutes } from '@/layouts/Root/layouts/SignUp/routes'
import SignUp from '../pages/SignUp'
import { ROLES } from '@/constants/roles'

export const signInRoutes = createRoute({
  getParentRoute: () => signUpLayoutRoutes,
  path: 'login',
  component: SignIn,
  beforeLoad: async ({ context }) => {
    if (context.auth?.id) {
      if (context.auth?.roles?.includes(ROLES.ADMIN) || context.auth?.roles?.includes(ROLES.SUPER_ADMIN)) {
        throw redirect({ to: '/admin/panel/analytics', replace: true })
      } else if (context.auth?.roles?.includes(ROLES.TEACHER)) {
        throw redirect({ to: '/teacher/dashboard', replace: true })
      } else if (context.auth?.roles?.includes(ROLES.STUDENT)) {
        throw redirect({ to: '/learner/main', replace: true, search: { search: '' } })
      }
    }
    const token = localStorage.getItem('token')
    if (token) {
      const response = await userInfoApi('', 'get', {
        withCredentials: false,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }).catch(() => {
        context.setAuth(null)
        clearLocalStorage()
      })
      if (response && response.data.id) {
        const { data } = response

        if (i18.resolvedLanguage !== data.selected_locale) {
          i18.changeLanguage(data.selected_locale)
        }
        if (themeSignal.getValue() !== data.selected_theme) {
          toggleTheme(data.selected_theme as 'light' | 'dark')
        }
        context.setAuth(data)
        throw redirect({ to: '/', replace: true })
      }
    }
  },
})

export const signUpRoutes = createRoute({
  getParentRoute: () => signUpLayoutRoutes,
  path: 'sign-up',
  component: SignUp,
  beforeLoad: async ({ context }) => {
    if (context.auth?.id) {
      throw redirect({ to: '/', replace: true })
    }
    const token = localStorage.getItem('token')
    if (token) {
      const response = await userInfoApi('', 'get', {
        withCredentials: false,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }).catch(() => {
        context.setAuth(null)
        clearLocalStorage()
      })
      if (response && response.data.id) {
        const { data } = response

        if (i18.resolvedLanguage !== data.selected_locale) {
          i18.changeLanguage(data.selected_locale)
        }
        if (themeSignal.getValue() !== data.selected_theme) {
          toggleTheme(data.selected_theme as 'light' | 'dark')
        }
        context.setAuth(data)
        throw redirect({ to: '/', replace: true })
      }
    }
  },
})

const resetPasswordRoute = createRoute({
  getParentRoute: () => signUpLayoutRoutes,
  path: 'reset-password',
  beforeLoad: async ({ context }) => {
    if (context.auth?.id) {
      throw redirect({ to: '/', replace: true })
    }
    const token = localStorage.getItem('token')
    if (token) {
      const res = await userInfoApi('', 'get', {
        withCredentials: false,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }).catch(() => {
        context.setAuth(null)
        clearLocalStorage()
      })

      if (res) {
        const { data } = res
        if (i18.resolvedLanguage !== data.selected_locale) {
          i18.changeLanguage(data.selected_locale)
        }
        if (themeSignal.getValue() !== data.selected_theme) {
          toggleTheme(data.selected_theme as 'light' | 'dark')
        }
        context.setAuth(data)
        throw redirect({ to: '/', replace: true })
      }
    }
  },
  component: SignUpLayout,
})

const step1Route = createRoute({
  getParentRoute: () => resetPasswordRoute,
  path: 'step-1',
  component: Step1,
})

const step2Route = createRoute({
  getParentRoute: () => resetPasswordRoute,
  path: 'step-2',
  component: Step2,
})

const step3Route = createRoute({
  getParentRoute: () => resetPasswordRoute,
  path: 'step-3',
  component: Step3,
})

const step4Route = createRoute({
  getParentRoute: () => resetPasswordRoute,
  path: 'step-4',
  component: Step4,
})

export const resetPasswordRoutesWithSteps = resetPasswordRoute.addChildren([
  step1Route,
  step2Route,
  step3Route,
  step4Route,
])
