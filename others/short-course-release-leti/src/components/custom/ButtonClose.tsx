import Close from '@assets/icons/Close'
import { Slot } from '@radix-ui/react-slot'
import { cn } from '@src/utils'
import { type VariantProps, cva } from 'class-variance-authority'
import * as React from 'react'

const buttonCloseVariants = cva(
  `custom-focus-contrast inline-flex items-center justify-center bg-[var(--neutral-container-default)] text-[var(--neutral-on-container)] transition-colors hover:bg-[var(--neutral-container-hover)] hover:text-[var(--neutral-hover)] focus-visible:bg-[var(--neutral-container-hover)] focus-visible:text-[var(--neutral-hover)] disabled:pointer-events-none`,
  {
    variants: {
      size: {
        lg: 'h-[var(--size-48)] w-[var(--size-48)] rounded-md',
        md: 'h-[var(--size-36)] w-[var(--size-36)] rounded-md',
        sm: 'h-[var(--size-24)] w-[var(--size-24)] rounded',
        xs: 'h-[var(--size-20)] w-[var(--size-20)] rounded',
        '2xs': 'h-[var(--size-16)] w-[var(--size-16)] rounded',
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
