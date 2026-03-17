import { cn } from '@/utils'
import { ButtonIcon } from '@new_components'
import { EmojiNormal, Paperclip2, Send2 } from 'iconsax-react'
import { Controller, useForm } from 'react-hook-form'
import TextareaAutosize from 'react-textarea-autosize'
import { useChat } from '../../providers/TeacherChatProvider'
import { useAuth } from '@/context/AuthProvider'

interface IForm {
  message: string
}

export function ChatInput() {
  const { sendMessage, isSendingMessage, selectedChat } = useChat()
  const { control, handleSubmit, setValue } = useForm<IForm>()
  const userInfo = useAuth()

  function onSubmit(data: IForm) {
    if (!data.message.trim() || !selectedChat?.id) return
    sendMessage(selectedChat.id, {
      created: Date.now(),
      id: null,
      chat_id: selectedChat.id,
      user_id: `${userInfo?.id ?? 0}`,
      sender_role: { label: 'Teacher', value: 'TEACHER' },
      message: data.message,
    })

    setValue('message', '')
  }

  return (
    <div className='ChatInput min-h-[--chat-input-height] shrink-0 border-t border-[--border-muted] bg-[--background-surface-1] p-[--space-x2-5]'>
      <div className=''>
        <div className='flex items-center justify-between rounded-2xl border border-[--border-muted] bg-[--background-surface-1] p-[--space-x2]'>
          <div className='flex w-full items-end gap-[--space-x1-5]'>
            <div className='shrink-0'>
              <ButtonIcon disabled variant='ghost-neutral' size='md' icon={<EmojiNormal variant='Bold' />} />
            </div>
            <div className='flex grow items-center self-center'>
              <Controller
                control={control}
                name='message'
                render={({ field }) => (
                  <TextareaAutosize
                    {...field}
                    maxRows={4}
                    maxLength={1000}
                    className={cn(
                      'resize-none border-none p-0 outline-none',
                      'base-headline-2 w-full bg-transparent text-[--foreground-default]',
                      'placeholder:base-headline-2 placeholder:text-[--foreground-muted]',
                      'focus:outline-none focus:ring-0',
                    )}
                    placeholder='Message'
                  />
                )}
              />
            </div>
            <div className='shrink-0'>
              <div className='btn-group flex items-center justify-end gap-[--space-x2]'>
                <ButtonIcon disabled variant='ghost-accent' size='md' icon={<Paperclip2 />} />
                <ButtonIcon
                  variant='primary-accent'
                  onClick={handleSubmit(onSubmit)}
                  loading={isSendingMessage}
                  size='md'
                  icon={<Send2 variant='Bold' />}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
