import { cn } from '@utils'
import {
  type AccordionContentProps,
  AccordionContent as RAccordionContent,
} from '@radix-ui/react-accordion'
import { forwardRef } from 'react'

const AccordionContent = forwardRef<
  React.ElementRef<typeof RAccordionContent>,
  AccordionContentProps
>(({ className, children, ...props }, ref) => (
  <RAccordionContent
    ref={ref}
    className='data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden transition-all'
    {...props}
  >
    <div
      className={cn('border-t border-[var(--border-muted)] py-5', className)}
    >
      {children}
    </div>
  </RAccordionContent>
))

AccordionContent.displayName = AccordionContent.displayName

export { AccordionContent }
