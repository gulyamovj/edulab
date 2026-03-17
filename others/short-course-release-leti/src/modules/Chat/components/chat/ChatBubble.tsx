import { cn } from '@utils'

type Props = {
  children: React.ReactNode
  isOwn: boolean
  className?: string
}

export function ChatBubble({ children, isOwn, className }: Props) {
  return (
    <div
      className={cn(
        'base-paragraph-1 rounded-md p-[--space-x2-5]',
        isOwn
          ? 'bg-[--accent-default] text-[--accent-on-accent]'
          : 'bg-[--neutral-container-default] text-[--foreground-default]',
        className,
      )}
    >
      {children}
    </div>
  )
}
