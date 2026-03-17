import { Badge } from '@new_components'

export default function ChatContentEmptyState() {
  return (
    <div className='flex h-full flex-col items-center justify-center'>
      <Badge size='sm' variant='secondary-neutral'>
        Select a chat to start messaging
      </Badge>
    </div>
  )
}
