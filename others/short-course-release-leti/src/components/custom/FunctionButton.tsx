import { Slot } from '@radix-ui/react-slot'
import { cn } from '@src/utils'
import { type VariantProps, cva } from 'class-variance-authority'
import * as React from 'react'

const functionButtonVariants = cva(
  `custom-paragraph-1 custom-focus-soft inline-flex items-center justify-center gap-2 rounded transition-colors hover:text-[var(--accent-hover)] focus-visible:text-[var(--accent-hover)] disabled:text-[var(--foreground-disabled)]`,
  {
    variants: {
      variant: {
        primary: `text-[var(--accent-default)]`,
        secondary: `text-[var(--foreground-default)]`,
        tertiary: `text-[var(--foreground-soft)]`,
      },
    },
    defaultVariants: {
      variant: 'secondary',
    },
  },
)

export interface FunctionButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof functionButtonVariants> {
  asChild?: boolean
  leftIcon?: React.ElementType
  rightIcon?: React.ElementType
  iconVariant?: 'Linear' | 'Outline' | 'TwoTone' | 'Bulk' | 'Broken' | 'Bold'
}

const FunctionButton = React.forwardRef<HTMLButtonElement, FunctionButtonProps>(
  (
    {
      className,
      variant,
      asChild = false,
      iconVariant = 'Linear',
      leftIcon: LeftIcon,
      rightIcon: RightIcon,
      children,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp className={cn(functionButtonVariants({ variant, className }))} ref={ref} {...props}>
        {LeftIcon && <LeftIcon size={24} variant={iconVariant} />}
        {children && <span className='inline-block rounded py-0.5'>{children}</span>}
        {RightIcon && <RightIcon size={24} variant={iconVariant} />}
      </Comp>
    )
  },
)
FunctionButton.displayName = 'Button'

export { FunctionButton, functionButtonVariants }
