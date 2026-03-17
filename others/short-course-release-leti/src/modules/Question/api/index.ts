import { getInstance } from '@/helpers/httpClient'
import { QUESTION } from '../constants/api'

export const questionApi = getInstance(QUESTION)
