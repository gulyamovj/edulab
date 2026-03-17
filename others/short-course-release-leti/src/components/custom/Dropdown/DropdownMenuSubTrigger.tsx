import { cn } from '@utils'
import { SubTrigger } from '@radix-ui/react-dropdown-menu'
import { ChevronRight } from 'lucide-react'
import { forwardRef } from 'react'

const DropdownMenuSubTrigger = forwardRef<
  React.ElementRef<typeof SubTrigger>,
  React.ComponentPropsWithoutRef<typeof SubTrigger> & {
    inset?: boolean
  }
>(({ className, inset, children, ...props }, ref) => (
  <SubTrigger
    ref={ref}
    className={cn(
      'flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none data-[disabled]:pointer-events-none data-[highlighted]:bg-[var(--neutral-container-soft)] data-[highlighted]:data-[state=open]:bg-[var(--neutral-container-soft)] data-[state=open]:bg-[var(--accent-container-soft)] data-[highlighted]:text-[var(--accent-hover)] data-[state=open]:text-[var(--accent-hover)]',
      inset && 'pl-8',
      className,
    )}
    {...props}
  >
    {children}
    <ChevronRight size={16} className='ml-auto' />
  </SubTrigger>
))
DropdownMenuSubTrigger.displayName = SubTrigger.displayName

export { DropdownMenuSubTrigger }
