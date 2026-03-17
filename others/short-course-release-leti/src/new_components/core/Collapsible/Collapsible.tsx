import * as CollapsiblePrimitive from '@radix-ui/react-collapsible'
import { cn } from '@utils'
import React from 'react'

const Collapsible = React.forwardRef<
  React.ElementRef<typeof CollapsiblePrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof CollapsiblePrimitive.Root>
>(({ className, ...props }, ref) => (
  <CollapsiblePrimitive.Root ref={ref} className={cn('flex w-full flex-col gap-[--space-x3]', className)} {...props} />
))

const CollapsibleTrigger = React.forwardRef<
  React.ElementRef<typeof CollapsiblePrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof CollapsiblePrimitive.Trigger>
>(({ className, ...props }, ref) => <CollapsiblePrimitive.Trigger ref={ref} className={cn('', className)} {...props} />)

const CollapsibleContent = ({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof CollapsiblePrimitive.Content>) => (
  <CollapsiblePrimitive.Content
    className={cn(
      'data-[state=open]:animate-slide-down data-[state=closed]:animate-slide-up overflow-hidden transition-all',
      className,
    )}
    {...props}
  />
)

export { Collapsible, CollapsibleTrigger, CollapsibleContent }
