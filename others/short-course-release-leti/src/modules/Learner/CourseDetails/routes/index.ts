import { createRoute, redirect } from '@tanstack/react-router'
import { LearnerCourseDetails } from '../pages/LearnerCourseDetails'
import { learnerParentRoute } from '../../routes'
import { MainPendingComponent } from '@/layouts/Root/layouts/Public/layouts/Main/components/MainPendingComponent'
import { enrollmentApi } from '@/modules/Enrollment/api'
import { courseInfoQuery } from '@/modules/Course/api'
import { toast } from 'sonner'
import { pathOr } from 'ramda'

export const courseDetailsRoutes = [
  createRoute({
    getParentRoute: () => learnerParentRoute,
    path: 'course-details/$id',
    component: LearnerCourseDetails,
    shouldReload: false,
    gcTime: 0,
    async loader({ params: { id }, context: { queryClient } }) {
      await enrollmentApi('check', 'get', {
        queryParams: { course_id: id },
      })
        .then(async ({ data: { status } }) => {
          if (!(status === 'APPROVED' || status === 'STARTED')) {
            throw redirect({
              to: '/course-overview/$id',
              params: { id },
              replace: true,
            })
          }
          const course = await queryClient.fetchQuery(courseInfoQuery({ id })).catch((error) => {
            toast.error(pathOr('Error', ['data', 'message'], error), {
              position: 'top-right',
              richColors: true,
            })
            throw redirect({
              to: '/course-overview/$id',
              params: { id },
              replace: true,
            })
          })

          return course
        })
        .catch((error) => {
          toast.error(pathOr('Error', ['data', 'message'], error), {
            position: 'top-right',
            richColors: true,
          })
          throw redirect({
            to: '/course-overview/$id',
            params: { id },
            replace: true,
          })
        })
    },
    pendingComponent: MainPendingComponent,
  }),
]
