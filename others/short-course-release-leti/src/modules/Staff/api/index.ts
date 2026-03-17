import { getInstance } from '@/helpers/httpClient'
import { STAFF } from '../constants'
import { errorToast } from '@/utils'
import { AxiosRequestConfig } from 'axios'

export const staffApi = getInstance(STAFF)
export const staffAllApi = async (data?: AxiosRequestConfig) => {
  try {
    return staffApi('all', 'get', data).then((response) => response.data)
  } catch (error) {
    errorToast(error)
    throw error
  }
}
