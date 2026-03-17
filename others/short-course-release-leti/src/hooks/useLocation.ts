import { nanoid } from 'nanoid'

const createSubscribers = (): Record<string, (value: any) => void> => ({})

export function createStore() {
  const subs = createSubscribers()
  const store: Record<string | symbol, unknown> & {
    history: typeof history
    subscribe: (onStoreChange: () => void) => () => void
  } = {
    history,
    subscribe(listener: (value: any) => void) {
      const id = nanoid()
      subs[id] = listener
      return () => {
        return delete subs[id]
      }
    },
  }

  return new Proxy(store, {
    set(target, key, value) {
      Object.keys(subs).forEach((key) => {
        const subscriber = subs[key]
        subscriber(value)
      })
      target[key] = value
      return true
    },
  })
}

// export function useLocation() {
// const subscribers = useMemo(createSubscribers, [])
// const subscribe = useLatest((subscriber: () => void) => {
//   const id = nanoid()
//   subscribers[id] = subscriber
//   return () => {
//     delete subscribers[id]
//   }
// })
// const locationStore = useMemo(() => createStore(), [])
// const getSnapshot = useLatest((...args: []) => {
//   return router.state.location
// })

//   return useSyncExternalStore((o) => o, getSnapshot.current)
// }
