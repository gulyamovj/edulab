import { useChat } from '../../providers/TeacherChatProvider'
import ChatCourseList from './ChatCourseList'
import ChatStudentList from './ChatStudentList'
import ChatSidebarCourseHeader from './ChatSidebarCourseHeader'
import ChatSidebarStudentHeader from './ChatSidebarStudentHeader'

export default function ChatSidebar() {
  const { selectedGroupChat } = useChat()

  // useEffect(() => {
  //   console.log('chats', groupedChats)
  // }, [])

  return (
    <div className='ChatSidebar flex h-full max-h-[600px] min-h-[600px] w-full flex-col overflow-hidden rounded-lg bg-[--background-surface-1]'>
      <div className='border-b border-[--border-muted] px-[--space-x3] py-[--space-x2-5]'>
        {!selectedGroupChat ? <ChatSidebarCourseHeader /> : <ChatSidebarStudentHeader />}
      </div>
      {!selectedGroupChat ? <ChatCourseList /> : <ChatStudentList />}
    </div>
  )
}
