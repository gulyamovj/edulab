import { Fragment } from 'react'
import { ChatHeader, ChatInput, ChatMessageList } from '../chat'

type Props = {
  onClose?: () => void
}

export function ChatWindow({ onClose }: Props) {
  return (
    <Fragment>
      <ChatHeader onClose={onClose} />
      <ChatMessageList />
      <ChatInput />
    </Fragment>
  )
}
