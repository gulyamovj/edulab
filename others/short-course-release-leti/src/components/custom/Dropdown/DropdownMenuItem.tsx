import { cn } from '@utils'
import { Item } from '@radix-ui/react-dropdown-menu'
import { forwardRef } from 'react'

const DropdownMenuItem = forwardRef<
  React.ElementRef<typeof Item>,
  React.ComponentPropsWithoutRef<typeof Item> & {
    inset?: boolean
  }
>(({ className, inset, ...props }, ref) => (
  <Item
    ref={ref}
    className={cn(
      'base-paragraph-1 relative flex cursor-default select-none items-center rounded-md bg-transparent px-2.5 py-2 text-[var(--foreground-default)] outline-none transition-colors data-[disabled]:bg-[var(--static-transparent)] data-[highlighted]:bg-[var(--neutral-container-soft)] data-[disabled]:text-[var(--foreground-disabled)] data-[highlighted]:text-[var(--accent-hover)]',
      inset && 'pl-8',
      className,
    )}
    {...props}
  />
))
DropdownMenuItem.displayName = Item.displayName

export { DropdownMenuItem }
