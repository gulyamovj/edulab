import { create } from 'zustand'

type LayoutStore = {
  footer: boolean
  header: boolean
}

type CurrActive = {
  chapterId?: number
  topicId?: number
  stepId?: number
}

export const useLayoutStore = create<LayoutStore>()(() => ({
  footer: true,
  header: true,
}))

export const setFooter = (nextValue: boolean) => useLayoutStore.setState({ footer: nextValue })
export const setHeader = (nextValue: boolean) => useLayoutStore.setState({ header: nextValue })

export const useCurrActiveStore = create<CurrActive>()(() => ({
  chapterId: 0,
  topicId: 0,
  stepId: 0,
}))

export const setCurrActive = (nextValue: CurrActive) =>
  useCurrActiveStore.setState((prev) => ({ ...prev, ...nextValue }))
export const getCurrActive = () => useCurrActiveStore.getState()
