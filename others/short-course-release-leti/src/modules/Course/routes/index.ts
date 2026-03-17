import CourseOverview from '../pages/CourseOverview'
import { createRoute, redirect } from '@tanstack/react-router'
import { enrollmentApi } from '@src/modules/Enrollment/api'
import { toast } from 'sonner'
import { learnerLayoutRoute } from '@/layouts/Root/layouts/Authorized/layouts/Learner/routes'

export const courseRoutes = createRoute({
  getParentRoute: () => learnerLayoutRoute,
  beforeLoad: async ({ params }) => {
    // const authInfo = auth || queryClient.getQueryState<definitions['UserInfoDTO']>([userInfoApi.url])?.data
    // if (!authInfo) {
    //   setAuth(null)
    //   throw redirect({ to: '/', replace: true })
    // }

    // setAuth(authInfo)

    if ('id' in params) {
      const res = await enrollmentApi('check', 'get', { queryParams: { course_id: params.id } }).catch((error) => {
        toast.error(error?.data?.message || 'Error', {
          position: 'top-right',
          richColors: true,
        })
        throw redirect({ to: '/', replace: true })
      })
      if (res?.data?.status === 'APPROVED' || res?.data?.status === 'STARTED') {
        throw redirect({ to: '/learner/course-details/$id', params: { id: params.id }, replace: true })
      }
    }
  },
  path: 'course-overview/$id',
  component: CourseOverview,
})
