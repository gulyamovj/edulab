'use client'

import { definitions } from '@schema'
import { PropsWithChildren, createContext, useContext, useSyncExternalStore } from 'react'

import { useLatest, useSignal } from '@hooks'

export const authContext = createContext<definitions['UserInfoDTO'] | null>(null)

export const authUpdaterContext = createContext<(value: definitions['UserInfoDTO'] | null) => void>(() => {})

type Props = {
  userInfo: definitions['UserInfoDTO'] | null
} & PropsWithChildren

export const AuthProvider = ({ children, userInfo }: Props) => {
  const userInfoSignal = useSignal<definitions['UserInfoDTO'] | null>(userInfo)

  const state = useSyncExternalStore(userInfoSignal.pureSubscribe, userInfoSignal.getValue, () => userInfo)
  const setUserInfo = useLatest((value: definitions['UserInfoDTO'] | null) => {
    userInfoSignal.value = value
  })

  return (
    <authContext.Provider value={state}>
      <authUpdaterContext.Provider value={setUserInfo.current}>{children}</authUpdaterContext.Provider>
    </authContext.Provider>
  )
}

export const useAuth = () => {
  const auth = useContext(authContext)
  if (typeof auth === 'undefined') {
    throw new Error('authContext must be used within a AuthProvider')
  }
  return auth
}

export const useAuthUpdater = () => {
  const updater = useContext(authUpdaterContext)
  if (typeof updater === 'undefined') {
    throw new Error('authUpdaterContext must be used within a AuthUpdaterProvider')
  }
  return updater
}
