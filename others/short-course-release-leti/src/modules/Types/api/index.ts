import { getInstance } from '@helpers/httpClient'
import { errorToast } from '@src/utils'

export const typesApi = getInstance('/types/')
export const typesAll = async (pathParams: { variable: string }) => {
  try {
    return typesApi('{variable}', 'get', { pathParams }).then((response) => response.data)
  } catch (error) {
    errorToast(error)
    throw error
  }
}
