import { getInstance } from '@helpers/httpClient'
import { CATEGORY } from '../constants/api'
import { queryOptions } from '@tanstack/react-query'
import { errorToast } from '@src/utils'

export const categoryApi = getInstance(CATEGORY)
export const categoryAll = async () => {
  try {
    return categoryApi('all', 'get').then((response) => response.data)
  } catch (error) {
    errorToast(error)
    throw error
  }
}
export const categoryAllQuery = () => {
  return queryOptions({
    queryKey: [categoryApi.url, 'all'],
    queryFn: categoryAll,
  })
}
