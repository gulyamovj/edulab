import { Target } from '@hooks'
import { Data } from './httpClient'

export function changeSignalStatus<T>(
  signal: Target<Data<T>>,
  status: 'loading' | 'idle' | 'fetching',
  rest?: { data?: T; error?: unknown },
) {
  signal((draft) => {
    switch (status) {
      case 'fetching': {
        draft.status = status
        draft.isFetching = true
        draft.isLoading = false
        draft.isIdle = false
        if (rest?.data) {
          draft.data = rest.data
        }
        break
      }
      case 'loading': {
        draft.status = status
        draft.isFetching = true
        draft.isLoading = true
        draft.isIdle = false
        if (rest?.data) {
          draft.data = rest.data
        }
        break
      }
      case 'idle': {
        draft.status = status
        draft.isFetching = false
        draft.isLoading = false
        draft.isIdle = true
        if (rest?.data) {
          draft.data = rest.data
        }
        if (rest?.error) {
          draft.error = rest.error
        }
        break
      }
    }
  })
}
