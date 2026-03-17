import { ChatDateSeparator, ChatMessage } from '../chat'
import { Fragment, useEffect, useRef } from 'react'
import { useChat } from '../../providers/TeacherChatProvider'
import { useAuth } from '@/context/AuthProvider'
import { useSyncExternalStore } from 'use-sync-external-store/shim'

export function ChatMessageList() {
  const userInfo = useAuth()
  const { messagesSignal } = useChat()
  const { groupedMessages } = useSyncExternalStore(messagesSignal.pureSubscribe, messagesSignal.getValue)
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const currentUserRoles = userInfo?.roles ?? []

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [groupedMessages])

  return (
    // <SignalConsumer signal={messagesSignal}>
    //   {({ value: { groupedMessages } }) => {
    //     return (
    <div className='ChatMessageList flex flex-grow flex-col gap-[--space-x2-5] overflow-y-auto bg-[--background-surface-2] px-[--space-x4] py-[--space-x5]'>
      {Object.entries(groupedMessages)
        .reverse()
        .map(([date, msgs]) => {
          const messages = msgs ?? []

          return (
            <Fragment key={date}>
              <ChatDateSeparator date={date} />
              <div className='flex flex-col gap-[--space-x2-5]'>
                {[...messages].reverse().map((msg) => (
                  <ChatMessage
                    key={msg.id}
                    message={msg}
                    isOwn={currentUserRoles.includes(msg.sender_role?.value ?? '')}
                  />
                ))}
              </div>
              <div className='chat-anchor' ref={scrollRef} />
            </Fragment>
          )
        })}
    </div>
    //     )
    //   }}
    // </SignalConsumer>
  )
}
