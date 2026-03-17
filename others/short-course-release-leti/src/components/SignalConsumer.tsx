import { Target } from '@hooks'
import { ReactNode, useSyncExternalStore } from 'react'

type Props<Snapshot> = {
  signal: Target<Snapshot>
  children: ({ value, signal }: { value: Snapshot; signal: Target<Snapshot> }) => ReactNode
}

export function SignalConsumer<Snapshot>({ children, signal }: Props<Snapshot>) {
  const signalValues = useSyncExternalStore(signal.pureSubscribe, signal.getValue, signal.getServerSnapshot)

  return children({ value: signalValues, signal })
}
