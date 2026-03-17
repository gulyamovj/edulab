import { cn } from '@utils'
import { Separator } from '@radix-ui/react-dropdown-menu'
import { forwardRef } from 'react'

const DropdownMenuSeparator = forwardRef<
  React.ElementRef<typeof Separator>,
  React.ComponentPropsWithoutRef<typeof Separator>
>(({ className, ...props }, ref) => (
  <Separator
    ref={ref}
    className={cn('-mx-2 my-2 h-px bg-[var(--border-muted)]', className)}
    {...props}
  />
))
DropdownMenuSeparator.displayName = Separator.displayName

export { DropdownMenuSeparator }
