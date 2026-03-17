import { getInstance } from '@/helpers/httpClient'
import { queryOptions } from '@tanstack/react-query'
import { errorToast } from '@/utils'
import { CHAPTER } from '../constants/api'

export const chapterApi = getInstance(CHAPTER)

export const chapterAllInfoQuery = ({
  course_id,
  staleTime = 2000,
  enabled = true,
}: {
  course_id: string
  staleTime?: number
  enabled?: boolean
}) => {
  return queryOptions({
    staleTime,
    queryKey: [chapterApi.url, course_id],
    enabled,
    queryFn: async () => {
      try {
        return chapterApi('all', 'get', { params: { course_id } }).then(
          (response) => response.data,
        )
      } catch (error) {
        errorToast(error)
        return null
      }
    },
  })
}
