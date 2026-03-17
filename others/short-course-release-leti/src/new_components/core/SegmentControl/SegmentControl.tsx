'use client'

import * as React from 'react'
import * as SCTabsPrimitive from '@radix-ui/react-tabs'

import { cn } from '@utils'

type SCTabsSize = 'xs' | 'sm' | 'md'
type SCTabsVariant = 'primary' | 'secondary'

interface SCTabsContextValue {
  size: SCTabsSize
  variant: SCTabsVariant
}

const SCTabsContext = React.createContext<SCTabsContextValue | undefined>(undefined)

function useSCTabsContext() {
  const context = React.useContext(SCTabsContext)
  if (!context) {
    throw new Error('SCTabs sub-components must be used within <SCTabs>')
  }
  return context
}

interface SCTabsProps extends React.ComponentProps<typeof SCTabsPrimitive.Root> {
  size?: SCTabsSize
  variant?: SCTabsVariant
}

interface SCTabsTriggerProps extends React.ComponentProps<typeof SCTabsPrimitive.Trigger> {
  leftContent?: React.ReactNode
  rightContent?: React.ReactNode
}

function SCTabs({ className, size = 'md', variant = 'primary', ...props }: SCTabsProps) {
  return (
    <SCTabsContext.Provider value={{ size, variant }}>
      <SCTabsPrimitive.Root data-slot='sctabs' className={cn('flex flex-col gap-[--space-x2]', className)} {...props} />
    </SCTabsContext.Provider>
  )
}

function SCTabsList({ className, ...props }: React.ComponentProps<typeof SCTabsPrimitive.List>) {
  return (
    <SCTabsPrimitive.List
      data-slot='sctabs-list'
      className={cn(
        'flex flex-wrap items-center gap-px rounded-lg bg-[--neutral-container-default] p-[--space-0-5]',
        className,
      )}
      {...props}
    />
  )
}

function SCTabsTrigger({ leftContent, rightContent, className, children, ...props }: SCTabsTriggerProps) {
  const { size, variant } = useSCTabsContext()
  return (
    <SCTabsPrimitive.Trigger
      data-slot='sctabs-trigger'
      className={cn(
        'focus-contrast group relative flex flex-1 items-center justify-center gap-[--space-x2] rounded-md bg-transparent text-[--foreground-default] outline-none transition-colors',
        'data-[state=active]:shadow',

        'disabled:cursor-not-allowed disabled:bg-transparent disabled:text-[--foreground-disabled]',
        'data-[state=active]:disabled:bg-[--background-disabled] data-[state=active]:disabled:text-[--foreground-disabled]',

        variant === 'primary' &&
          'hover:bg-[--accent-container-hover] data-[state=active]:bg-[--accent-default] data-[state=active]:text-[--accent-on-accent]',
        variant === 'secondary' &&
          'hover:bg-[--neutral-container-default] data-[state=active]:bg-[--static-white] data-[state=active]:text-[--static-black]',

        size === 'xs' && 'base-footnote h-[--size-24] px-[--space-x2] [&_svg]:size-[--size-16]',
        size === 'sm' && 'custom-paragraph-1 h-[--size-28] px-[--space-x3] [&_svg]:size-[--size-20]',
        size === 'md' && 'base-headline-1 h-[--size-36] px-[--space-x4] [&_svg]:size-[--size-24]',

        'after:absolute after:-right-px after:top-1/2 after:h-[16px] after:w-px after:-translate-y-1/2 after:rounded-md after:bg-[--border-muted]',
        'last:after:hidden',
        'data-[state="active"]:after:hidden',
        '[&:has(+[data-state="active"])]:after:hidden',
        className,
      )}
      {...props}
    >
      {leftContent && (
        <span
          className={cn(
            'shrink-0',
            variant === 'primary' &&
              'text-[--accent-default] group-disabled:text-[--foreground-disabled] group-data-[state=active]:text-[--accent-on-accent] group-data-[state=active]:group-disabled:text-[--foreground-disabled]',
            variant === 'secondary' && 'text-current',
          )}
        >
          {leftContent}
        </span>
      )}
      <span className='shrink-0 empty:hidden'>{children}</span>
      {rightContent && (
        <span
          className={cn(
            'shrink-0',
            variant === 'primary' &&
              'text-[--accent-default] group-disabled:text-[--foreground-disabled] group-data-[state=active]:text-[--accent-on-accent] group-data-[state=active]:group-disabled:text-[--foreground-disabled]',
            variant === 'secondary' && 'text-current',
          )}
        >
          {rightContent}
        </span>
      )}
    </SCTabsPrimitive.Trigger>
  )
}

function SCTabsContent({ className, ...props }: React.ComponentProps<typeof SCTabsPrimitive.Content>) {
  return (
    <SCTabsPrimitive.Content
      data-slot='sctabs-content'
      className={cn('base-text flex-1 text-[--foreground-default] outline-none', className)}
      {...props}
    />
  )
}

export { SCTabs, SCTabsList, SCTabsTrigger, SCTabsContent }
