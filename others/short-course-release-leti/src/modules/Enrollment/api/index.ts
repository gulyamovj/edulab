import { errorToast } from '@/utils'
import { getInstance } from '@helpers/httpClient'
import { queryOptions } from '@tanstack/react-query'

export const enrollmentApi = getInstance('/enrollment/')

export const courseContentQuery = ({
  id,
  staleTime = 2000,
  enabled = true,
}: {
  id: string
  staleTime?: number
  enabled?: boolean
}) => {
  return queryOptions({
    staleTime,
    queryKey: ['course-content/{id}', id],
    enabled,
    queryFn: async () => {
      try {
        return enrollmentApi('course-content/{id}', 'get', { pathParams: { id } }).then((response) => response.data)
      } catch (error) {
        errorToast(error)
        return null
      }
    },
  })
}
