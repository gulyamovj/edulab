import { ChatBubble } from './ChatBubble'
import { cn } from '@utils'
import { ChatMessageInfo } from './ChatMessageInfo'
import { MessageInfoDTO } from '../../types'

type Props = {
  message: MessageInfoDTO
  isOwn: boolean
}

export function ChatMessage({ message, isOwn }: Props) {
  return (
    <div className={cn('flex', isOwn ? 'justify-end' : 'justify-start')}>
      <div className='ChatMessage flex max-w-[70%] flex-col'>
        <ChatBubble className='flex flex-col gap-[--space-0-5]' isOwn={isOwn}>
          <p className='m-0'>{message.message}</p>
          <ChatMessageInfo message={message} isOwn={isOwn} />
        </ChatBubble>
      </div>
    </div>
  )
}
