import ChatSidebar from './ChatSidebar'
import ChatContent from './ChatContent'
import { ChatProvider } from '../../providers/TeacherChatProvider'

export default function TeacherChat() {
  return (
    <ChatProvider>
      <div className='TeacherChat grid grid-cols-[300px_1fr] gap-[--space-x2]'>
        <ChatSidebar />
        <ChatContent />
      </div>
    </ChatProvider>
  )
}
