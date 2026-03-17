import { getInstance } from '@/helpers/httpClient'
import { TOPIC } from '../constants/api'
import { queryOptions } from '@tanstack/react-query'
import { errorToast } from '@/utils'

export const topicApi = getInstance(TOPIC)

export const topicAllInfoQuery = ({
  chapter_id,
  staleTime = 2000,
  enabled = true,
}: {
  chapter_id: string
  staleTime?: number
  enabled?: boolean
}) => {
  return queryOptions({
    staleTime,
    queryKey: [topicApi.url, chapter_id],
    enabled,
    queryFn: async () => {
      try {
        return topicApi('all', 'get', { queryParams: { chapter_id } }).then((response) => response.data)
      } catch (error) {
        errorToast(error)
        return null
      }
    },
  })
}
