import { changeSignalStatus } from '@helpers/changeSignalStatus'
import { Data, defaultRequestValue } from '@helpers/httpClient'
import { Target, useSignal } from '@hooks'
import { definitions } from '@schema'
import { useLocation, useNavigate } from '@tanstack/react-router'
import { PropsWithChildren, createContext } from 'react'
import { getQuery } from '@utils'
import { enrollmentApi } from '@src/modules/Enrollment/api'
import { isNil, prop } from 'ramda'
import { userApi } from '@src/modules/User/api'

export type AdminPanelCtxType = {
  pushQueryParam?: (params: Record<string, unknown> & { search?: string; size?: number; page?: number }) => void
  fetchEnrollmentList?: (
    params: Record<string, string | number | boolean | null> & { search?: string; size?: number; page?: number },
  ) => Promise<definitions['PageableContentDTO«List«EnrollmentListInfoDTO»»'] | undefined>
  fetchUserList?: (
    params: Record<string, string | number | null> & { search?: string; size?: number; page?: number },
  ) => Promise<definitions['PageableContentDTO«List«UserShortInfoDTO»»'] | undefined>
  enrollmentListSignal?: Target<EnrollmentListSignalType>
  userListSignal?: Target<UserListSignalType>
}

type EnrollmentListSignalType = Data<definitions['PageableContentDTO«List«EnrollmentListInfoDTO»»'] | null>
type UserListSignalType = Data<definitions['PageableContentDTO«List«UserShortInfoDTO»»'] | null>

export const AdminPanelCtx = createContext<AdminPanelCtxType>({})

export function AdminPanelProvider({ children }: PropsWithChildren) {
  const navigate = useNavigate()
  const enrollmentListSignal = useSignal<EnrollmentListSignalType>(defaultRequestValue)
  const pathname = useLocation({
    select: (location) => location.pathname as '/admin/panel/analytics' | '/admin/panel/user-management',
  })

  const userListSignal = useSignal<UserListSignalType>(defaultRequestValue)

  async function fetchEnrollmentList(
    params: Record<string, string | number | boolean | null> & { search?: string; size?: number; page?: number },
  ) {
    changeSignalStatus(enrollmentListSignal, 'loading')

    const newParams = { ...getQuery(), ...params }
    Object.keys(params).map((key) => {
      const value = params[key]
      if (isNil(value)) {
        delete newParams[key]
      } else {
        if (Array.isArray(value)) {
          newParams[key] = value.map((item) => prop('value', item)).join(',')
        }
      }
    })

    try {
      const { data } = await enrollmentApi('', 'get', { params: newParams })
      changeSignalStatus(enrollmentListSignal, 'idle', { data })
      return data
    } catch (error) {
      changeSignalStatus(enrollmentListSignal, 'idle', { error })
    }
  }

  async function fetchUserList(
    params: Record<string, string | number | null> & { search?: string; size?: number; page?: number },
  ) {
    changeSignalStatus(userListSignal, 'loading')

    const newParams = { ...getQuery(), ...params }
    Object.keys(params).map((key) => {
      const value = params[key]
      if (isNil(value)) {
        delete newParams[key]
      } else {
        if (Array.isArray(value)) {
          newParams[key] = value.map((item) => prop('value', item)).join(',')
        }
      }
    })
    try {
      const { data } = await userApi('', 'get', { params: newParams })
      changeSignalStatus(userListSignal, 'idle', { data })
      return data
    } catch (error) {
      changeSignalStatus(userListSignal, 'idle', { error })
    }
  }

  function pushQueryParam(params: Record<string, unknown> & { search?: string; size?: number; page?: number }) {
    navigate({
      from: pathname,
      replace: true,
      search: (state) => {
        const newQuery = { ...state, ...params }
        Object.keys(params).map((key) => {
          const value = params[key]
          if (isNil(value)) {
            delete newQuery[key as keyof typeof newQuery]
          } else {
            if (Array.isArray(value)) {
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              newQuery[key as keyof typeof newQuery] = value.map((item) => prop('value', item)).join(',') as any
            }
          }
        })
        return {
          ...newQuery,
          ...('search' in newQuery && { search: decodeURIComponent(newQuery.search!) }),
        }
      },
    })
  }

  return (
    <AdminPanelCtx.Provider
      value={{
        // tab,
        fetchEnrollmentList,
        fetchUserList,
        pushQueryParam,
        enrollmentListSignal,
        userListSignal,
      }}
    >
      {children}
    </AdminPanelCtx.Provider>
  )
}
