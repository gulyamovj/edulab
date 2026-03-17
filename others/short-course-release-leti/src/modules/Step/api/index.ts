import { getInstance } from '@/helpers/httpClient'
import { STEP } from '../constants/api'
import { queryOptions } from '@tanstack/react-query'
import { errorToast } from '@/utils'

export const stepApi = getInstance(STEP)

export const stepAllInfoQuery = ({
  topic_id,
  staleTime = 2000,
  enabled = true,
}: {
  topic_id: string
  staleTime?: number
  enabled?: boolean
}) => {
  return queryOptions({
    staleTime,
    queryKey: [stepApi.url, topic_id],
    enabled,
    queryFn: async () => {
      try {
        return stepApi('all', 'get', { queryParams: { topic_id } }).then((response) => response.data)
      } catch (error) {
        errorToast(error)
        return null
      }
    },
  })
}
