import { getInstance } from '@/helpers/httpClient'
import { errorToast } from '@/utils'
import { queryOptions } from '@tanstack/react-query'
import { toast } from 'sonner'

export const publicApi = getInstance('/public/')

export const publicCourseAllInfoQuery = ({
  staleTime = 2000,
  enabled = true,
}: {
  staleTime?: number
  enabled?: boolean
}) => {
  return queryOptions({
    staleTime,
    queryKey: [publicApi.url],
    enabled,
    queryFn: async () => {
      try {
        return publicApi('course/all', 'get').then((response) => response.data)
      } catch (error) {
        errorToast(error)
        return null
      }
    },
  })
}

export const publicCourseInfoQuery = ({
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
    queryKey: [publicApi.url, id],
    enabled,
    queryFn: async () => {
      try {
        return publicApi('course/{id}', 'get', { pathParams: { id } })
          .then((response) => response.data)
          .catch((err) => {
            toast.error(err.message || err.data.message || 'Unknown error', {
              richColors: true,
              position: 'top-right',
            })
          })
      } catch (error) {
        errorToast(error)
        return null
      }
    },
  })
}
