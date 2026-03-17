import { cn } from '@utils'
import {
  type AccordionItemProps,
  AccordionItem as RAccordionItem,
} from '@radix-ui/react-accordion'
import { forwardRef } from 'react'

type Props = AccordionItemProps

const AccordionItem = forwardRef<HTMLDivElement, Props>(
  ({ className, ...props }, ref) => (
    <RAccordionItem
      ref={ref}
      className={cn('-mb-px border-y border-[var(--border-muted)]', className)}
      {...props}
    />
  ),
)
AccordionItem.displayName = 'AccordionItem'

export { AccordionItem }
