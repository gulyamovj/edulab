import { getInstance } from '@helpers/httpClient'
import { PROFILE, TEACHING } from '../constants'
import { queryOptions } from '@tanstack/react-query'
import { errorToast } from '@/utils'
import { COURSE_STATUS } from '../Dashboard/components/tabs'

export const teachingApi = getInstance(TEACHING)
export const teacherCourses = getInstance(`${TEACHING}own`)
export const profileApi = getInstance(PROFILE)

export const teacherCoursesQuery = (params?: { filter: COURSE_STATUS }, staleTime?: number) => {
  return queryOptions({
    staleTime: staleTime ? staleTime : 2000,
    queryKey: [teacherCourses.url, 'list', { ...params }],
    enabled: !!params,
    queryFn: async () => {
      try {
        return teacherCourses('', 'get', { params: params?.filter === 'ALL' ? {} : params }).then(
          (response) => response.data,
        )
      } catch (error) {
        errorToast(error)
        return null
      }
    },
  })
}
