'use client'

import * as React from 'react'
import { Command as CommandPrimitive } from 'cmdk'
import { Search } from 'lucide-react'

import { cn } from '@utils'
//import { Dialog, DialogContent } from '@/components/ui/dialog'

const Command = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive>
>(({ className, ...props }, ref) => {
  return (
    <CommandPrimitive
      ref={ref}
      className={cn(
        'flex h-full w-full flex-col overflow-hidden rounded-lg bg-[--background-surface-1] text-[--foreground-default]',
        className,
      )}
      {...props}
    />
  )
})
Command.displayName = CommandPrimitive.displayName

//const CommandDialog = ({ children, ...props }: DialogProps) => {
//  return (
//    <Dialog {...props}>
//      <DialogContent className='overflow-hidden p-0 shadow-lg'>
//        <Command className='[&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-group]]:px-2 [&_[cmdk-input-wrapper]_svg]:h-5 [&_[cmdk-input-wrapper]_svg]:w-5 [&_[cmdk-input]]:h-12 [&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:h-5 [&_[cmdk-item]_svg]:w-5'>
//          {children}
//        </Command>
//      </DialogContent>
//    </Dialog>
//  )
//}

const CommandInput = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive.Input>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Input>
>(({ className, ...props }, ref) => {
  return (
    <div
      className='flex items-center gap-[--space-x2] border-b border-[--border-muted] px-3 text-[--foreground-default]'
      cmdk-input-wrapper=''
    >
      <span className='icon [&_svg]:size-[--size-16]'>
        <Search />
      </span>

      <CommandPrimitive.Input
        ref={ref}
        className={cn(
          'flex h-[--size-40] w-full rounded-md border-transparent bg-transparent py-3 text-sm outline-none',
          'placeholder:text-[--foreground-muted]',
          'disabled:cursor-not-allowed disabled:opacity-50',
          'focus-visible:border-transparent focus-visible:outline-none focus-visible:ring-0',
          className,
        )}
        {...props}
      />
    </div>
  )
})

CommandInput.displayName = CommandPrimitive.Input.displayName

const CommandList = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.List>
>(({ className, ...props }, ref) => {
  return (
    <CommandPrimitive.List
      ref={ref}
      className={cn('max-h-[300px] overflow-y-auto overflow-x-hidden', className)}
      {...props}
    />
  )
})

CommandList.displayName = CommandPrimitive.List.displayName

const CommandEmpty = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive.Empty>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Empty>
>((props, ref) => <CommandPrimitive.Empty ref={ref} className='base-text py-[--space-x2] text-center' {...props} />)

CommandEmpty.displayName = CommandPrimitive.Empty.displayName

const CommandGroup = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive.Group>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Group>
>(({ className, ...props }, ref) => (
  <CommandPrimitive.Group
    ref={ref}
    className={cn(
      'text-foreground [&_[cmdk-group-heading]]:text-muted-foreground overflow-hidden p-1 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium',
      className,
    )}
    {...props}
  />
))

CommandGroup.displayName = CommandPrimitive.Group.displayName

const CommandSeparator = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <CommandPrimitive.Separator ref={ref} className={cn('-mx-1 h-px bg-[--border-muted]', className)} {...props} />
))
CommandSeparator.displayName = CommandPrimitive.Separator.displayName

const CommandItem = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Item>
>(({ className, ...props }, ref) => (
  <CommandPrimitive.Item
    ref={ref}
    className={cn(
      'base-text relative flex cursor-pointer select-none items-center gap-[--space-x2] rounded-md px-[--space-x3] py-[--space-x2] text-[--foreground-default] outline-none transition-colors',
      'data-[selected=true]:bg-[--neutral-container-default]',
      'data-[disabled=true]:pointer-events-none data-[disabled=true]:text-[--foreground-disabled]',
      '[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
      className,
    )}
    {...props}
  />
))

CommandItem.displayName = CommandPrimitive.Item.displayName

//const CommandShortcut = ({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) => {
//  return <span className={cn('text-muted-foreground ml-auto text-xs tracking-widest', className)} {...props} />
//}
//CommandShortcut.displayName = 'CommandShortcut'

export {
  Command,
  //CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  //CommandShortcut,
  CommandSeparator,
}
