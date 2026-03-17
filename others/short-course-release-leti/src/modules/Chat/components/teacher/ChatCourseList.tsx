import { Avatar, Badge } from '@new_components'
import { useChat } from '../../providers/TeacherChatProvider'
import { isValid, format } from 'date-fns'

// const dummyData = [
//   {
//     id: 1,
//     title: 'The mysteries of thinking, or how to think effectively',
//     date: '16.05.2026',
//     views: 150,
//   },
//   {
//     id: 2,
//     title: 'The mysteries of thinking, or how to think effectively',
//     date: '16.05.2026',
//     views: 150,
//   },
//   {
//     id: 3,
//     title: 'The mysteries of thinking, or how to think effectively',
//     date: '16.05.2026',
//     views: 150,
//   },
//   {
//     id: 4,
//     title: 'The mysteries of thinking, or how to think effectively',
//     date: '16.05.2026',
//     views: 150,
//   },
//   {
//     id: 5,
//     title: 'The mysteries of thinking, or how to think effectively',
//     date: '16.05.2026',
//     views: 150,
//   },
//   {
//     id: 6,
//     title: 'The mysteries of thinking, or how to think effectively',
//     date: '16.05.2026',
//     views: 150,
//   },
//   {
//     id: 7,
//     title: 'The mysteries of thinking, or how to think effectively',
//     date: '16.05.2026',
//     views: 150,
//   },
//   {
//     id: 8,
//     title: 'The mysteries of thinking, or how to think effectively',
//     date: '16.05.2026',
//     views: 150,
//   },
//   {
//     id: 9,
//     title: 'The mysteries of thinking, or how to think effectively',
//     date: '16.05.2026',
//     views: 150,
//   },
//   {
//     id: 10,
//     title: 'The mysteries of thinking, or how to think effectively',
//     date: '16.05.2026',
//     views: 150,
//   },
//   {
//     id: 11,
//     title: 'The mysteries of thinking, or how to think effectively',
//     date: '16.05.2026',
//     views: 150,
//   },
//   {
//     id: 12,
//     title: 'The mysteries of thinking, or how to think effectively',
//     date: '16.05.2026',
//     views: 150,
//   },
// ]

export default function ChatCourseList() {
  const { setSelectedGroupChat, groupedChats } = useChat()

  return (
    <div className='courses__list d-flex h-full flex-grow flex-col overflow-y-auto py-[--space-x2-5]'>
      {groupedChats?.map((group) => {
        const id = group?.course?.id || 0
        const title = group?.course?.title || ''
        const chatLength = group?.chats?.length ?? 0
        const chat = group?.chats[0]
        const date = new Date(chat?.last_message?.created || 0)
        const lastMsgDate = isValid(date) ? format(date, 'HH:mm') : '--:--'
        // const studentInfo = chat?.members?.find((user) => user?.account_type === 'STUDENT')
        // const studentName = `${studentInfo?.firstname} ${studentInfo?.lastname}`
        // const lastMsg = chat?.last_message?.message || ''

        return (
          <div
            key={id}
            className='courses__item flex cursor-pointer items-start gap-[--space-x2] p-[--space-x3] hover:bg-[--background-surface-2]'
            onClick={() => setSelectedGroupChat(group)}
          >
            <div className='courses__item-left flex flex-grow items-center gap-[--space-x2]'>
              <Avatar size='lg' fallback={title} />
              <div className='courses__item-heading flex flex-col'>
                <h3 className='base-paragraph-2 line-clamp-2 text-balance text-[--foreground-default]'>{title}</h3>
              </div>
            </div>
            <div className='courses__item-right flex flex-shrink-0 flex-col items-end gap-[--space-1]'>
              <span className='base-caption-2 text-[--foreground-muted]'>{lastMsgDate}</span>
              <Badge size='xs' variant='primary-accent'>
                {chatLength}
              </Badge>
            </div>
          </div>
        )
      })}
    </div>
  )
}
