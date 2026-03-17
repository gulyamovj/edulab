import { Badge } from '@new_components'
import { format, isToday, isYesterday } from 'date-fns'

type Props = {
  date: string
}

export function ChatDateSeparator({ date }: Props) {
  const parsedDate = new Date(date)

  const label = isToday(parsedDate)
    ? 'Today'
    : isYesterday(parsedDate)
    ? 'Yesterday'
    : format(parsedDate, 'd MMMM yyyy')

  return (
    <div className='flex items-center justify-center'>
      <Badge size='sm' variant='secondary-neutral'>
        {label}
      </Badge>
    </div>
  )
}
