import { cn } from '@utils'
import {
  AccordionHeader,
  type AccordionTriggerProps,
  AccordionTrigger as RAccordionTrigger,
} from '@radix-ui/react-accordion'
import { ChevronDown } from 'lucide-react'
import { forwardRef } from 'react'

const AccordionTrigger = forwardRef<
  React.ElementRef<typeof RAccordionTrigger>,
  AccordionTriggerProps
>(({ className, children, ...props }, ref) => (
  <AccordionHeader>
    <RAccordionTrigger
      ref={ref}
      className={cn(
        'flex items-start justify-between gap-[104px] py-4 text-left transition-all [&[data-state=open]>svg]:rotate-180',
        className,
      )}
      {...props}
    >
      {children}
      <ChevronDown className='h-4 w-4 shrink-0 transition-transform duration-200' />
    </RAccordionTrigger>
  </AccordionHeader>
))
AccordionTrigger.displayName = AccordionTrigger.displayName

export { AccordionTrigger }
