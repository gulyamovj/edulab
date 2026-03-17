import { errorToast } from '@/utils'
import { getInstance } from '@helpers/httpClient'
import { keepPreviousData, queryOptions } from '@tanstack/react-query'

export const statsApi = getInstance('/statistics/')

export const studentStatsApi = getInstance('/student-stats/')

export function studentStatsQuery({
  params,
  staleTime = 2000,
}: {
  params?: {
    [x: string]: unknown
    course_ids?: number[]
    search?: string
    size?: number
    page?: number
  }
  staleTime?: number
}) {
  return queryOptions({
    staleTime: staleTime,
    queryKey: [studentStatsApi.url, 'list', { ...params }],
    enabled: !!params,
    placeholderData: keepPreviousData,
    queryFn: async () => {
      try {
        return studentStatsApi('', 'get', { params }).then((response) => response.data)
      } catch (error) {
        errorToast(error)
        return null
      }
    },
  })
}
