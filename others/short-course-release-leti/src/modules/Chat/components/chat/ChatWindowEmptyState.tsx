import ChatEmptyStateIcon from '../../assets/images/chat-empty-state-icon.png'

export function ChatWindowEmptyState() {
  return (
    <div className='chat-empty-state flex h-full flex-col items-center justify-center gap-[--space-x3] px-[--space-x10] pb-[--space-x10] text-center'>
      <div className='chat-empty-state__icon mx-auto w-full max-w-[120px]'>
        <img className='h-full w-full object-contain' src={ChatEmptyStateIcon} alt='Empty chat' />
      </div>
      <div className='chat-empty-state__text flex flex-col gap-[--space-x2]'>
        <h3 className='base-title-2 text-[--foreground-default]'>No messages yet</h3>
        <p className='base-paragraph-1 text-balance text-[--foreground-muted]'>
          Start a conversation with your teacher. Ask questions, share updates.
        </p>
      </div>
    </div>
  )
}
