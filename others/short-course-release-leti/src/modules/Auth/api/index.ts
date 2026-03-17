import { getInstance } from '@helpers/httpClient'

import * as API from '../constants/api'

export const signInApi = getInstance(API.SIGN_IN, { withCredentials: false })
export const userInfoApi = getInstance(API.USER_INFO, { withCredentials: true })
export const resetPasswordApi = getInstance(API.RESET_PASSWORD, { withCredentials: true })
export const signUpApi = getInstance(API.SIGN_UP, { withCredentials: false })
