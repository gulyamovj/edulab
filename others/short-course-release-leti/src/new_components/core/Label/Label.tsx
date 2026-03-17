import * as LabelPrimitive from '@radix-ui/react-label'
import { cn } from '@src/utils'
import { type VariantProps, cva } from 'class-variance-authority'
import * as React from 'react'

const labelVariants = cva('inline-block transition-all', {
  variants: {
    size: {
      lg: 'base-paragraph-1',
      md: 'base-footnote',
      sm: 'base-caption-2',
    },
    variant: {
      default: 'text-[--foreground-soft]',
      error: 'text-[--error-default]',
      disabled: 'text-[--foreground-disabled]',
    },
  },
})

export type LabelProps = React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root> &
  VariantProps<typeof labelVariants> & {
    required?: boolean
  }

const Label = React.forwardRef<React.ElementRef<typeof LabelPrimitive.Root>, LabelProps>(
  ({ className, size, variant, required, children, ...props }, ref) => (
    <LabelPrimitive.Root ref={ref} className={cn(labelVariants({ size, variant }), className)} {...props}>
      {children}
      {required && <span className='ml-0.5 text-[--error-default]'>*</span>}
    </LabelPrimitive.Root>
  ),
)
Label.displayName = LabelPrimitive.Root.displayName

export { Label }
