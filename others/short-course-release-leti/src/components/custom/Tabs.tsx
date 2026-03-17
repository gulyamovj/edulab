'use client'

import * as TabsPrimitive from '@radix-ui/react-tabs'
import { cn } from '@src/utils'
import * as React from 'react'

type Props = {} & TabsPrimitive.TabsProps

/**[Full docs. (Radix UI)](https://www.radix-ui.com/primitives/docs/components/tabs)
 *
 * A set of layered sections of content—known as tab panels—that are displayed one at a time.
 */
const TabRoot = React.forwardRef<React.ElementRef<typeof TabsPrimitive.Root>, Props>((props, ref) => {
  return (
    <TabsPrimitive.Root {...props} ref={ref}>
      {props.children}
    </TabsPrimitive.Root>
  )
})

TabRoot.displayName = TabsPrimitive.Root.displayName

type TabsListProps = {
  /**
   * Whether keyboard navigation should loop around
   * @defaultValue false
   */
  loop?: boolean
} & TabsPrimitive.TabsListProps

const TabList = React.forwardRef<React.ElementRef<typeof TabsPrimitive.List>, TabsListProps>(
  ({ className, ...props }, ref) => (
    <TabsPrimitive.List
      ref={ref}
      className={cn('flex gap-3 border-b-2 border-[var(--border-muted)]', className)}
      {...props}
    />
  ),
)
TabList.displayName = TabsPrimitive.List.displayName

type TabsTriggerProps = {
  /**
   * A unique value that associates the trigger with a content.
   */
  value: string
  className?: string
  size?: 'md' | 'sm'
  leftIcon?: React.ElementType
  rightIcon?: React.ElementType
  iconVariant?: 'Linear' | 'Outline' | 'TwoTone' | 'Bulk' | 'Broken' | 'Bold'
  indicator?: boolean
} & TabsPrimitive.TabsTriggerProps

const TabTrigger = React.forwardRef<React.ElementRef<typeof TabsPrimitive.Trigger>, TabsTriggerProps>(
  (
    {
      className,
      children,
      size = 'md',
      iconVariant = 'Linear',
      leftIcon: LeftIcon,
      rightIcon: RightIcon,
      indicator,
      ...props
    },
    ref,
  ) => (
    <TabsPrimitive.Trigger
      ref={ref}
      className={cn(
        size === 'sm' && 'h-[var(--size-48)] px-4',
        size === 'md' && 'h-[var(--size-56)] px-5',
        'base-text -mb-0.5 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-t-md border-b-2 border-[var(--static-transparent)] text-[var(--foreground-default)] transition-all',
        'hover:border-[var(--accent-default)]',
        'custom-focus focus-visible:border-[var(--accent-default)]',
        'disabled:pointer-events-none disabled:text-[var(--foreground-disabled)] disabled:data-[state=active]:border-[var(--border-muted)] disabled:data-[state=active]:bg-[var(--background-disabled)] disabled:data-[state=active]:text-[var(--foreground-disabled)]',
        'data-[state=active]:text-foreground data-[state=active]:border-[var(--accent-default)] data-[state=active]:bg-[var(--accent-container-soft)] data-[state=active]:text-[var(--accent-hover)]',
        'hover:data-[state=active]:bg-[var(--accent-container-hover)]',
        className,
      )}
      {...props}
    >
      {LeftIcon && <LeftIcon size={24} variant={iconVariant} />}

      <div className='flex items-center gap-2 px-1'>
        <span>{children}</span>
        {indicator && <span className='h-1.5 w-1.5 rounded-full bg-[var(--error-default)]' />}
      </div>

      {RightIcon && <RightIcon size={24} variant={iconVariant} />}
    </TabsPrimitive.Trigger>
  ),
)
TabTrigger.displayName = TabsPrimitive.Trigger.displayName

type TabsContentProps = {
  /**
   * A unique value that associates the content with a trigger.
   */
  value: string
  /**
   * Used to force mounting when more control is needed. Useful when
   * controlling animation with React animation libraries.
   */
  forceMount?: true
} & TabsPrimitive.TabsContentProps

const TabContent = React.forwardRef<React.ElementRef<typeof TabsPrimitive.Content>, TabsContentProps>(
  ({ className, ...props }, ref) => <TabsPrimitive.Content ref={ref} className={cn('pt-6', className)} {...props} />,
)
TabContent.displayName = TabsPrimitive.Content.displayName

export { TabRoot, TabList, TabTrigger, TabContent }
