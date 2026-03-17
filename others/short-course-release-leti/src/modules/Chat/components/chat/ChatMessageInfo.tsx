import { MessageInfoDTO } from '../../types'
import { ChatTimestamp } from './ChatTimestamp'

type Props = {
  message: MessageInfoDTO
  isOwn: boolean
}
export function ChatMessageInfo({ message, isOwn }: Props) {
  return (
    <div className='ChatMessageInfo flex items-center justify-end gap-[--space-x2]'>
      <ChatTimestamp timestamp={message?.created || 0} isOwn={isOwn} />
    </div>
  )
}
