import { AvatarText, ButtonClose, ButtonIcon } from '@new_components'
import { SearchNormal1 } from 'iconsax-react'
import { useChat } from '../../providers/TeacherChatProvider'

type Props = {
  onClose?: () => void
}

export function ChatHeader({ onClose }: Props) {
  const { selectedChat } = useChat()
  const studentInfo = selectedChat?.members?.find((user) => user?.account_type === 'STUDENT')
  const studentName = `${studentInfo?.firstname} ${studentInfo?.lastname}`

  return (
    <header className='ChatHeader h-[56px] shrink-0 border-b border-[--border-muted] bg-[--background-surface-1] py-[--space-x2-5] pl-[--space-x3] pr-[--space-x4]'>
      <div className='flex items-center justify-between gap-[--space-x3]'>
        <div className='chat__header-left'>
          <AvatarText direction='vertical' size='sm' name={studentName} avatarProps={{ size: 'lg' }} />
        </div>
        <div className='chat__header-right'>
          <div className='btn-group flex items-center justify-end gap-[--space-x3]'>
            <ButtonIcon disabled variant='ghost-neutral' icon={<SearchNormal1 />} />
            {onClose && <ButtonClose size='sm' onClick={onClose} />}
          </div>
        </div>
      </div>
    </header>
  )
}
