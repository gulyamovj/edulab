import { format, isValid } from 'date-fns'
import { cn } from '@utils'

type Props = {
  timestamp: number
  isOwn: boolean
}

export function ChatTimestamp({ timestamp, isOwn }: Props) {
  const date = new Date(timestamp)
  const formattedDate = isValid(date) ? format(date, 'HH:mm') : '--:--'

  return (
    <div className={cn('base-footnote', isOwn ? 'text-[--accent-on--accent]' : 'text-[--foreground-muted]')}>
      {formattedDate}
    </div>
  )
}
