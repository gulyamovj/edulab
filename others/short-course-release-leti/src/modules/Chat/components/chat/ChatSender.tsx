import { type Message } from '../../types'
type Props = {
  message: Message
}

export function ChatSender({ message }: Props) {
  return <div className='ChatSender'>{message.name}</div>
}
