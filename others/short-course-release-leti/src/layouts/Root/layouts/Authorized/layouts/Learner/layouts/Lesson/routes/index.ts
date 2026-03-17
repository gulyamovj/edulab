// CHANGED: Updated lessonRoutes to use learnerLayoutRoute as parent
// LessonRoutes are now part of the learner layout since only learners take courses

import { createRoute, redirect } from '@tanstack/react-router'
import { learnerLayoutRoute } from '@/layouts/Root/layouts/Authorized/layouts/Learner/routes'
import { COURSE_LEARN } from '@src/modules/CourseLearn/routes'
import CourseLearn from '@src/modules/CourseLearn/pages/CourseLearn'
import i18 from '@lib/i18n/i18-next'
import { userInfoApi } from '@src/modules/Auth/api'
import { themeSignal, toggleTheme } from '@src/context/ThemeContext'
import { clearLocalStorage } from '@helpers/storageToken'
import { LessonLayout } from '../pages/LessonLayout'
import { MainPendingComponent } from '@/layouts/Root/layouts/Public/layouts/Main/components/MainPendingComponent'
import { setFooter } from '@/stores'

// CHANGED: LessonLayout now uses learnerLayoutRoute as parent instead of rootRoutes
export const lessonLayoutRoutes = createRoute({
  getParentRoute: () => learnerLayoutRoute,
  id: 'lessonLayoutRoutes',
  component: LessonLayout,
  shouldReload: false,
  loader: async ({ context: { setAuth, auth, queryClient } }) => {
    if (auth) return { auth }

    const { data } = await queryClient.ensureQueryData({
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

    if (i18.resolvedLanguage !== data.selected_locale) {
      i18.changeLanguage(data.selected_locale)
    }
    if (themeSignal.getValue() !== data.selected_theme) {
      toggleTheme(data.selected_theme as 'light' | 'dark')
    }
    setAuth(data)
    return { auth: data }
  },
  pendingComponent: MainPendingComponent,
})

export const courseLearnRoutes = [
  createRoute({
    getParentRoute: () => lessonLayoutRoutes,
    path: COURSE_LEARN,
    component: CourseLearn,
    beforeLoad() {
      setFooter(false)
    },
    onLeave() {
      setFooter(true)
    },
    // async loader(ctx) {
    //   const {
    //     params: { id },
    //     context: { queryClient },
    //   } = ctx
    //   const course = await queryClient.fetchQuery(courseInfoQuery({ id })).catch((error) => {
    //     toast.error(pathOr('Error', ['data', 'message'], error), {
    //       position: 'top-right',
    //       richColors: true,
    //     })
    //     throw redirect({
    //       to: '/learner/course-details/$id',
    //       params: { id },
    //       replace: true,
    //     })
    //   })
    //   return course
    // },
    // pendingComponent: MainPendingComponent,
  }),
]
export const lessonRoutes = lessonLayoutRoutes.addChildren([...courseLearnRoutes])
