import { Avatar, ButtonIcon } from '@new_components'
import { useChat } from '../../providers/TeacherChatProvider'
import { ChevronLeft } from 'lucide-react'

export default function ChatSidebarStudentHeader() {
  const { selectedGroupChat, setSelectedGroupChat, setSelectedStudent } = useChat()
  return (
    <div className='ChatSidebarStudentHeader relative z-[1] flex items-center gap-[--space-x3]'>
      <ButtonIcon
        className='flex-shrink-0 rounded-full'
        variant='secondary-neutral'
        icon={<ChevronLeft />}
        onClick={() => {
          setSelectedGroupChat(null)
          setSelectedStudent(null)
        }}
      />
      <div className='flex-grow'>
        <div className='flex items-center gap-[--space-x2]'>
          <Avatar size='lg' />
          <div className='flex flex-col'>
            <h3 className='base-paragraph-2 line-clamp-1 text-balance text-[--foreground-default]'>
              {selectedGroupChat?.course?.title}
            </h3>

            <p className='base-caption-2 text-balance text-[--foreground-muted]'>
              {selectedGroupChat?.chats?.length || 0} learners
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
