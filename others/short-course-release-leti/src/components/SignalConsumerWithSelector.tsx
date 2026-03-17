import { Target, useLatest } from '@hooks'
import { ReactNode } from 'react'
import { useSyncExternalStoreWithSelector } from 'use-sync-external-store/shim/with-selector'

type Props<Snapshot extends Selection, Selection> = {
  signal: Target<Snapshot>
  selector: (snapshot: Snapshot) => Selection
  children: ({ value, signal }: { value: Selection; signal: Target<Snapshot> }) => ReactNode
}

export function SignalConsumerWithSelector<Snapshot extends Selection, Selection>({
  children,
  signal,
  selector,
}: Props<Snapshot, Selection>) {
  const signalUpdaterLatest = useLatest(selector)
  const signalValues = useSyncExternalStoreWithSelector(signal.pureSubscribe, signal.getValue, null, (selection) =>
    signalUpdaterLatest.current ? signalUpdaterLatest.current(selection) : selection,
  )

  return children({ value: signalValues, signal })
}
