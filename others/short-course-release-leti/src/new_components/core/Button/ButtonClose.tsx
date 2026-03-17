import Close from '@assets/icons/Close'
import { Slot } from '@radix-ui/react-slot'
import { cn } from '@src/utils'
import { type VariantProps, cva } from 'class-variance-authority'
import * as React from 'react'

const buttonCloseVariants = cva(
  `focus-contrast inline-flex items-center justify-center bg-[--neutral-container-default] text-[--neutral-on-container] transition-colors hover:bg-[--neutral-container-hover] hover:text-[--neutral-hover] focus-visible:bg-[--neutral-container-hover] focus-visible:text-[--neutral-hover] disabled:pointer-events-none`,
  {
    variants: {
      size: {
        lg: 'size-[--size-48] rounded-md',
        md: 'size-[--size-36] rounded-md',
        sm: 'size-[--size-24] rounded',
        xs: 'size-[--size-20] rounded',
        '2xs': 'size-[--size-16] rounded',
      },
    },
    defaultVariants: {
      size: 'sm',
    },
  },
)

export type ButtonCloseProps = {
  asChild?: boolean
} & React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonCloseVariants>

const ButtonClose = React.forwardRef<HTMLButtonElement, ButtonCloseProps>(
  ({ className, size = 'sm', asChild = false, children, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp className={cn(buttonCloseVariants({ size, className }))} ref={ref} {...props}>
        <Close size={size} />
        {children}
      </Comp>
    )
  },
)
ButtonClose.displayName = 'ButtonClose'

export { ButtonClose, buttonCloseVariants }
