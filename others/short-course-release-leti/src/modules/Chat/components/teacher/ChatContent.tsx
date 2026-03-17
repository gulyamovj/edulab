import { useChat } from '../../providers/TeacherChatProvider'
import ChatContentEmptyState from './ChatContentEmptyState'
import { ChatWindow } from '../chat'

export default function ChatContent() {
  const { selectedChat } = useChat()

  return (
    <div className='ChatContent flex h-full max-h-[600px] min-h-[600px] w-full flex-col overflow-hidden rounded-lg bg-[--background-surface-1]'>
      {selectedChat ? <ChatWindow /> : <ChatContentEmptyState />}
    </div>
  )
}
