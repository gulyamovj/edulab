import { pathOr } from 'ramda'
import { toast } from 'sonner'

export function errorToast(error: unknown) {
  toast.error(pathOr('Error', ['data', 'message'], error), {
    position: 'top-right',
    richColors: true,
  })
}
