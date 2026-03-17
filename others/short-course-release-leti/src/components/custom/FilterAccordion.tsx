'use client'

import * as AccordionPrimitive from '@radix-ui/react-accordion'
import { cn } from '@src/utils'
import { ChevronDown } from 'lucide-react'
import * as React from 'react'

const FilterAccordion = AccordionPrimitive.Root

const FilterAccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item
    ref={ref}
    className={cn('-mb-px border-y border-[var(--border-muted)]', className)}
    {...props}
  />
))
FilterAccordionItem.displayName = 'AccordionItem'

const FilterAccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header>
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        'flex items-start justify-between gap-[104px] py-4 text-left transition-all [&[data-state=open]>svg]:rotate-180',
        className,
      )}
      {...props}
    >
      {children}
      <ChevronDown className='h-4 w-4 shrink-0 transition-transform duration-200' />
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
))
FilterAccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName

const FilterAccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className='data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden border-none transition-all'
    {...props}
  >
    <div
      className={cn(
        'border-t border-[var(--border-muted)] py-5 pb-6 pt-0',
        className,
      )}
    >
      {children}
    </div>
  </AccordionPrimitive.Content>
))

FilterAccordionContent.displayName = AccordionPrimitive.Content.displayName

export {
  FilterAccordion,
  FilterAccordionItem,
  FilterAccordionTrigger,
  FilterAccordionContent,
}
