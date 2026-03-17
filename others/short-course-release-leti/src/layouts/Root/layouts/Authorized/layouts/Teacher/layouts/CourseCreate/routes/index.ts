import { createRoute, redirect } from '@tanstack/react-router'
import { CourseDetailsLayoutPage } from '../pages/CourseDetailsLayoutPage'
import { courseInfoQuery } from '@/modules/Course/api'
import { pathOr } from 'ramda'
import { toast } from 'sonner'
import { CourseCreateLayout } from '../pages/CourseCreateLayout'
import { setFooter } from '@/stores'
import ChapterFillerLayout from '../pages/ChapterFillerLayout'
import CreatedCourseLayoutPage from '../pages/CreatedCourseLayoutPage'
import { teacherLayoutRoute } from '../../../routes'

export const courseCreateLayout = createRoute({
  path: 'course/create',
  getParentRoute: () => teacherLayoutRoute,
  component: CourseCreateLayout,
  onEnter() {
    setFooter(false)
  },
  onLeave() {
    setFooter(true)
  },
})

export const courseByIdLayout = createRoute({
  getParentRoute: () => courseCreateLayout,
  path: '$id',
  component: CreatedCourseLayoutPage,
  async loader({ params: { id }, context: { queryClient } }) {
    const result = await queryClient.fetchQuery(courseInfoQuery({ id })).catch((error) => {
      toast.error(pathOr('Error', ['data', 'message'], error), {
        position: 'top-right',
        richColors: true,
      })
      throw redirect({
        to: '/course/create/info/$id',
        params: { id },
        replace: true,
      })
    })
    return result
  },
})

export const pathlessCreatedCourseLayout = createRoute({
  getParentRoute: () => courseByIdLayout,
  id: 'createdCourseLayout',
  component: CourseDetailsLayoutPage,
})

export const pathlessChapterFillerLayout = createRoute({
  getParentRoute: () => courseByIdLayout,
  id: 'chapterFillerLayout',
  component: ChapterFillerLayout,
  // async loader({ params: { id }, context: { auth, queryClient } }) {
  //   if (auth?.id) {
  //     const result = await queryClient.fetchQuery(courseInfoQuery({ id })).catch((error) => {
  //       toast.error(pathOr('Error', ['data', 'message'], error), {
  //         position: 'top-right',
  //         richColors: true,
  //       })
  //       throw redirect({
  //         to: '/course/create/info/$id',
  //         params: { id },
  //         replace: true,
  //       })
  //     })
  //     return result
  //   } else {
  //     throw redirect({ to: '/login', replace: true })
  //   }
  // },
})
