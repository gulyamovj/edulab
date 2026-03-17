import { getInstance } from '@helpers/httpClient'
import { queryOptions } from '@tanstack/react-query'
import { errorToast } from '@utils'
import { COURSE } from '../constants/api'

export const courseApi = getInstance(COURSE)

export const courseInfoQuery = ({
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
    queryKey: [courseApi.url, id],
    enabled,
    queryFn: async () => {
      try {
        return courseApi('{id}', 'get', { pathParams: { id } }).then((response) => response.data)
      } catch (error) {
        errorToast(error)
        return null
      }
    },
  })
}
