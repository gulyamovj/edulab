import { useQuery } from '@tanstack/react-query'
import { Target } from './useSignal'
import { categoryAllQuery } from '@src/modules/Category/api'

type Props<T> = {
  signal: Target<T>
}

export const useOptions = <T>(_props: Props<T>) => {
  const {} = useQuery(categoryAllQuery())
}
