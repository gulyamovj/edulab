import { Popover, PopoverContent, PopoverTrigger } from '@radix-ui/react-popover'
import { Message } from 'iconsax-react'
import { cn } from '@utils'
import { ChatWindow } from '../chat/ChatWindow'
import { useState } from 'react'

import '../../assets/styles/chat.css'

const CHAT_BUTTON_HEIGHT = 48

export function FloatingChatButton() {
  const [open, setOpen] = useState<boolean>(false)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        className={cn(
          'fixed bottom-[--space-x4] right-[--space-x4]',
          'base-headline-1 inline-flex h-[48px] items-center justify-center gap-[--space-x2] rounded-full border border-[--border-muted] bg-[--background-surface-1] px-[--space-x4] py-[--space-x3] text-[--foreground-default]',
          'focus:outline-none focus:ring-0',
        )}
      >
        <span className='icon [&_svg]:size-[--size-20]'>
          <Message />
        </span>
        <span>Chat</span>
      </PopoverTrigger>

      <PopoverContent
        align='end'
        side='top'
        sideOffset={-CHAT_BUTTON_HEIGHT}
        onPointerDownOutside={(e) => {
          e.preventDefault()
        }}
      >
        <div className='flex max-h-[--chat-window-max-height] max-w-[--chat-window-max-width] flex-col overflow-hidden rounded-3xl shadow-xl'>
          <ChatWindow onClose={() => setOpen(false)} />
        </div>
      </PopoverContent>
    </Popover>
  )
}
