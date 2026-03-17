import { cn } from '@utils'
import { Content, Portal } from '@radix-ui/react-dropdown-menu'
import { forwardRef } from 'react'

const DropdownMenuContent = forwardRef<
  React.ElementRef<typeof Content>,
  React.ComponentPropsWithoutRef<typeof Content>
>(({ className, sideOffset = 5, ...props }, ref) => (
  <Portal>
    <Content
      ref={ref}
      sideOffset={sideOffset}
      className={cn(
        `bg-popover dropdown-menu-shadow data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 min-w-[280px] overflow-hidden rounded-lg border border-[var(--border-muted)] bg-[var(--background-surface-1)] p-2`,
        className,
      )}
      {...props}
    />
  </Portal>
))
DropdownMenuContent.displayName = Content.displayName

export { DropdownMenuContent }
