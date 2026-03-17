import { Avatar, Badge } from '@new_components'
import { Check } from 'lucide-react'
import { useChat } from '../../providers/TeacherChatProvider'
import { Fragment } from 'react'
import ChatStudentSearch from './ChatStudentSearch'
import { cn } from '@/utils'
import { format, isValid } from 'date-fns'

// const dummyData = [
//   {
//     id: 1,
//     name: 'Maryland Winkles',
//     last_message: 'Oh, so I need to flip the second fraction and then multiply?',
//     last_message_date: '16.07.2026',
//     unread: true,
//   },
//   {
//     id: 2,
//     name: 'Darlene Robertson',
//     last_message: 'I tried to do the homework, but I got stuck. Could you please explain it again?',
//     last_message_date: '16.07.2026',
//     unread: false,
//   },
//   {
//     id: 3,
//     name: 'Brittni Lando',
//     last_message: 'I didn’t know that',
//     last_message_date: '16.07.2026',
//     unread: false,
//   },
//   {
//     id: 4,
//     name: 'Tynisha Obey',
//     last_message: 'Then you multiply them. So instead of dividing, you turn it into a multiplication problem.',
//     last_message_date: '16.07.2026',
//     unread: false,
//   },
//   {
//     id: 5,
//     name: 'Maryland Winkles',
//     last_message: 'Oh, so I need to flip the second fraction and then multiply?',
//     last_message_date: '16.07.2026',
//     unread: true,
//   },
//   {
//     id: 6,
//     name: 'Darlene Robertson',
//     last_message: 'I tried to do the homework, but I got stuck. Could you please explain it again?',
//     last_message_date: '16.07.2026',
//     unread: false,
//   },
//   {
//     id: 7,
//     name: 'Brittni Lando',
//     last_message: 'I didn’t know that',
//     last_message_date: '16.07.2026',
//     unread: false,
//   },
//   {
//     id: 8,
//     name: 'Tynisha Obey',
//     last_message: 'Then you multiply them. So instead of dividing, you turn it into a multiplication problem.',
//     last_message_date: '16.07.2026',
//     unread: false,
//   },
//   {
//     id: 9,
//     name: 'Maryland Winkles',
//     last_message: 'Oh, so I need to flip the second fraction and then multiply?',
//     last_message_date: '16.07.2026',
//     unread: true,
//   },
//   {
//     id: 10,
//     name: 'Darlene Robertson',
//     last_message: 'I tried to do the homework, but I got stuck. Could you please explain it again?',
//     last_message_date: '16.07.2026',
//     unread: false,
//   },
//   {
//     id: 11,
//     name: 'Brittni Lando',
//     last_message: 'I didn’t know that',
//     last_message_date: '16.07.2026',
//     unread: false,
//   },
//   {
//     id: 12,
//     name: 'Tynisha Obey',
//     last_message: 'Then you multiply them. So instead of dividing, you turn it into a multiplication problem.',
//     last_message_date: '16.07.2026',
//     unread: false,
//   },
// ]

export default function ChatStudentList() {
  const { selectedGroupChat, setSelectedChat, selectedChat } = useChat()

  if (!selectedGroupChat || !selectedGroupChat?.chats.length) return null

  return (
    <Fragment>
      <ChatStudentSearch />

      <div className='students__list d-flex h-full flex-col overflow-y-auto'>
        {(selectedGroupChat?.chats ?? []).map((chat) => {
          const date = new Date(chat?.last_message?.created || 0)
          const lastMsgDate = isValid(date) ? format(date, 'HH:mm') : '--:--'
          const studentInfo = chat?.members?.find((user) => user?.account_type === 'STUDENT')
          const studentName = `${studentInfo?.firstname} ${studentInfo?.lastname}`
          const lastMsg = chat?.last_message?.message || ''

          return (
            <div
              key={chat?.id}
              className={cn(
                'students__item flex cursor-pointer items-start gap-[--space-x2] p-[--space-x3] hover:bg-[--neutral-container-soft]',
                selectedChat?.id === chat.id && 'bg-[--accent-container-soft]',
              )}
              onClick={() => setSelectedChat(chat)}
            >
              <div className='students__item-left flex flex-grow items-center gap-[--space-x2]'>
                <Avatar size='lg' status='success' fallback={studentName} />

                <div className='students__item-heading flex flex-col'>
                  <h3 className='base-paragraph-2 line-clamp-1 text-balance text-[--foreground-default]'>
                    {studentName}
                  </h3>

                  <p className='base-caption-2 line-clamp-1 text-balance text-[--foreground-muted]'>{lastMsg}</p>
                </div>
              </div>

              <div className='students__item-right flex flex-shrink-0 flex-col items-end gap-[--space-1]'>
                <div className='flex justify-end gap-[--space-1]'>
                  <span className='icon text-[--foreground-muted]'>
                    <Check size={16} />
                  </span>

                  <span className='base-caption-2 text-[--foreground-muted]'>{lastMsgDate}</span>
                </div>

                <Badge size='xs' variant='primary-accent'>
                  1
                </Badge>
              </div>
            </div>
          )
        })}
      </div>
    </Fragment>
  )
}
