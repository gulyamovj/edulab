import * as React from 'react'
import * as TabsPrimitive from '@radix-ui/react-tabs'

import { cn } from '@utils'

const Tabs = TabsPrimitive.Root

const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List> & {
    block?: boolean
  }
>(({ className, block, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(
      'inline-flex items-start justify-start gap-[--space-x3] border-b-2 border-[--border-muted]',
      block && 'w-full',
      className,
    )}
    {...props}
  />
))
TabsList.displayName = TabsPrimitive.List.displayName

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger> & {
    size?: 'md' | 'sm'
    leftContent?: React.ReactNode
    rightContent?: React.ReactNode
  }
>(({ className, size = 'sm', leftContent, rightContent, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      'focus-soft -mb-[2px] inline-flex items-center justify-center gap-[--space-x2] rounded-tl-md rounded-tr-md border-b-2 border-transparent text-[--foreground-muted] transition-all',
      'hover:border-[--foreground-default] hover:text-[--foreground-default]',
      'data-[state=active]:border-[--accent-default] data-[state=active]:bg-[--neutral-container-default] data-[state=active]:text-[--foreground-default]',
      'disabled:pointer-events-none disabled:cursor-not-allowed disabled:border-transparent disabled:text-[--foreground-disabled]',
      size === 'sm' && 'base-paragraph-2 h-[--size-40] px-[--space-x2-5] [&_svg]:size-[--size-20]',
      size === 'md' && 'base-text h-[--size-56] px-[--space-x4] [&_svg]:size-[--size-24]',
      className,
    )}
    {...props}
  >
    {leftContent && <span className='icon'>{leftContent}</span>}
    <span className='inline-block px-[--space-1]'>{props.children}</span>
    {rightContent && <span className='icon'>{rightContent}</span>}
  </TabsPrimitive.Trigger>
))
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName

const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => <TabsPrimitive.Content ref={ref} className={cn('', className)} {...props} />)
TabsContent.displayName = TabsPrimitive.Content.displayName

export { Tabs, TabsList, TabsTrigger, TabsContent }
