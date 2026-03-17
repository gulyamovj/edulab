import * as React from 'react'
import { Command as CommandPrimitive } from 'cmdk'
import { SearchIcon } from 'lucide-react'
import { cn } from '@utils'

function Command({ className, ...props }: React.ComponentProps<typeof CommandPrimitive>) {
  return (
    <CommandPrimitive
      data-slot='command'
      className={cn(
        'flex h-full w-full flex-col overflow-hidden rounded-lg bg-[--background-surface-1] text-[--foreground-default]',
        className,
      )}
      {...props}
    />
  )
}

function CommandInput({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Input>) {
  return (
    <div
      data-slot='command-input-wrapper'
      className='flex h-full items-center gap-[--space-x2] border-b border-[--border-muted] px-[--space-x3]'
    >
      <span className='icon text-[--foreground-muted] [&_svg]:size-[--size-16]'>
        <SearchIcon />
      </span>
      <CommandPrimitive.Input
        data-slot='command-input'
        className={cn(
          'flex h-full w-full border-0 bg-transparent p-0 py-[--space-x2] outline-none',
          'ring-0 ring-transparent focus:ring-0 focus:ring-transparent',
          'base-subhead text-[--foreground-default]',
          'placeholder:text-[--foreground-muted]',
          className,
        )}
        {...props}
      />
    </div>
  )
}

function CommandList({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      data-slot='command-list'
      className={cn(
        'flex flex-col gap-0.5 p-[--space-1]',
        'max-h-[300px] scroll-py-[--space-1] overflow-y-auto overflow-x-hidden',
        className,
      )}
      {...props}
    />
  )
}

function CommandEmpty({ ...props }: React.ComponentProps<typeof CommandPrimitive.Empty>) {
  return (
    <CommandPrimitive.Empty
      data-slot='command-empty'
      className='base-text py-[--space-x2] text-center text-[--foreground-soft]'
      {...props}
    />
  )
}

function CommandGroup({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      data-slot='command-group'
      className={cn(
        'overflow-hidden [&>div]:flex [&>div]:flex-col [&>div]:gap-0.5',
        '[&_[cmdk-group-heading]]:base-subhead [&_[cmdk-group-heading]]:py-[--space-x2] [&_[cmdk-group-heading]]:pl-[--space-x4] [&_[cmdk-group-heading]]:pr-[--space-x3] [&_[cmdk-group-heading]]:text-[--foreground-muted]',
        className,
      )}
      {...props}
    />
  )
}

function CommandSeparator({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Separator>) {
  return (
    <CommandPrimitive.Separator
      data-slot='command-separator'
      className={cn('my-[--space-x2] h-px bg-[--border-muted]', className)}
      {...props}
    />
  )
}

function CommandItem({
  className,
  isSelected,
  disabled,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Item> & {
  isSelected?: boolean
}) {
  return (
    <CommandPrimitive.Item
      className={cn(
        'base-text relative flex cursor-pointer select-none items-center gap-[--space-x2] rounded-md bg-transparent px-[--space-x3] py-[--space-x2] text-[--foreground-default] outline-none transition-colors',
        '[&_svg]:pointer-events-none [&_svg]:size-[--size-16] [&_svg]:shrink-0',
        'hover:bg-[--neutral-container-default]',
        isSelected && 'bg-[--accent-container-soft] text-[--accent-default] hover:bg-[--accent-container-hover]',
        disabled && 'pointer-events-none text-[--foreground-disabled]',
        className,
      )}
      disabled={disabled}
      {...props}
    />
  )
}

export { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem, CommandSeparator }
