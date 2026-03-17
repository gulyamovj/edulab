import { createRoute, redirect } from '@tanstack/react-router'
import { CourseCreate } from '@modules/CourseCreate/pages/CourseCreate'
import { CourseTypeCreate } from '@modules/CourseCreate/pages/CourseTypeCreate'
import { CourseUpload } from '@modules/CourseCreate/pages/CourseUpload'
import { CourseCreateDetails } from '@modules/CourseCreate/pages/CourseCreateDetails'
import { courseInfoQuery } from '@src/modules/Course/api'
import { toast } from 'sonner'
import { pathOr } from 'ramda'
import { setFooter } from '@stores'
import CourseCreateCurriculum from '../pages/CourseCreateCurriculum'
import CourseCreatePreview from '../pages/CourseCreatePreview'
import PreviewScormFile from '../components/PreviewScormFile'
import CourseCreateContent from '../pages/CourseCreateContent'
import {
  courseCreateLayout,
  pathlessCreatedCourseLayout,
  pathlessChapterFillerLayout,
  courseByIdLayout,
} from '@/layouts/Root/layouts/Authorized/layouts/Teacher/layouts/CourseCreate/routes'
import ChapterFiller from '../pages/ChapterFiller'

const courseCreateInfoRoute = createRoute({
  getParentRoute: () => courseCreateLayout,
  path: 'info',
  preload: false,
  component: CourseCreate,
  onEnter() {
    setFooter(false)
  },
  onLeave() {
    setFooter(true)
  },
})

const courseCreateDetailsRoute = createRoute({
  getParentRoute: () => pathlessCreatedCourseLayout,
  path: 'details',
  component: CourseCreateDetails,
  preload: false,
  // Do not cache this route's data after it's unloaded
  gcTime: 0,
  // Only reload the route when the user navigates to it or when deps change
  shouldReload: false,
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

const courseCreateContentRoute = createRoute({
  getParentRoute: () => pathlessCreatedCourseLayout,
  path: 'content',
  component: CourseCreateContent,
  preload: false,
  // Do not cache this route's data after it's unloaded
  gcTime: 0,
  // Only reload the route when the user navigates to it or when deps change
  shouldReload: false,
  async loader({ params: { id }, context: { queryClient } }) {
    const result = await queryClient.fetchQuery(courseInfoQuery({ id })).catch((error) => {
      toast.error(pathOr('Error', ['data', 'message'], error), {
        position: 'top-right',
        richColors: true,
      })
      throw redirect({
        to: '/course/create/info',
        params: { id },
        replace: true,
      })
    })
    return result
  },
})

const courseCreateCurriculumRoute = createRoute({
  getParentRoute: () => pathlessCreatedCourseLayout,
  path: 'curriculum',
  component: CourseCreateCurriculum,
  preload: false,
  // Do not cache this route's data after it's unloaded
  gcTime: 0,
  // Only reload the route when the user navigates to it or when deps change
  shouldReload: false,
  async loader({ params: { id }, context: { queryClient } }) {
    const result = await queryClient.fetchQuery(courseInfoQuery({ id })).catch((error) => {
      toast.error(pathOr('Error', ['data', 'message'], error), {
        position: 'top-right',
        richColors: true,
      })
      throw redirect({
        to: '/course/create/info',
        params: { id },
        replace: true,
      })
    })
    return result
  },
})

const courseCreatePreviewRoute = createRoute({
  getParentRoute: () => courseByIdLayout,
  path: 'preview',
  component: CourseCreatePreview,
  preload: false,
  // Do not cache this route's data after it's unloaded
  gcTime: 0,
  // Only reload the route when the user navigates to it or when deps change
  shouldReload: false,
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

const scormPreviewRoute = createRoute({
  getParentRoute: () => pathlessCreatedCourseLayout,
  path: 'scorm',
  component: PreviewScormFile,
  preload: false,
  // Do not cache this route's data after it's unloaded
  gcTime: 0,
  // Only reload the route when the user navigates to it or when deps change
  shouldReload: false,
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

const pathlessCourseDetailsLayout = pathlessCreatedCourseLayout.addChildren([
  courseCreateDetailsRoute,
  courseCreateCurriculumRoute,
  courseCreateContentRoute,
])

const chapterCreateRoute = createRoute({
  getParentRoute: () => pathlessChapterFillerLayout,
  path: 'chapter',
  component: ChapterFiller,
  preload: false,
  // Do not cache this route's data after it's unloaded
  gcTime: 0,
})

const pathlessLessonCreateLayout = pathlessChapterFillerLayout.addChildren([chapterCreateRoute])

const courseCreateRoute = createRoute({
  getParentRoute: () => courseCreateLayout,
  path: 'info/$id',
  preload: false,
  // Do not cache this route's data after it's unloaded
  gcTime: 0,
  // Only reload the route when the user navigates to it or when deps change
  shouldReload: false,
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
  component: CourseCreate,
})

const courseTypeCreateRoute = createRoute({
  getParentRoute: () => courseCreateLayout,
  path: 'type/$id',
  component: CourseTypeCreate,
  preload: false,
  // Do not cache this route's data after it's unloaded
  gcTime: 0,
  // Only reload the route when the user navigates to it or when deps change
  shouldReload: false,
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

const courseUploadCreateRoute = createRoute({
  getParentRoute: () => courseCreateLayout,
  path: 'upload/$id',
  component: CourseUpload,
  preload: false,
  // Do not cache this route's data after it's unloaded
  gcTime: 0,
  // Only reload the route when the user navigates to it or when deps change
  shouldReload: false,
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

const courseCreateRoutes = [
  courseCreateInfoRoute,
  courseCreateRoute,
  courseTypeCreateRoute,
  courseUploadCreateRoute,
  courseByIdLayout.addChildren([pathlessCourseDetailsLayout, courseCreatePreviewRoute, pathlessLessonCreateLayout]),
  scormPreviewRoute,
]

export const pathlessCourseCreateLayout = courseCreateLayout.addChildren(courseCreateRoutes)
