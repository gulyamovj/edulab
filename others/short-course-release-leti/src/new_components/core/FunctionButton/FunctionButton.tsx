import * as React from 'react'
import { Slot, Slottable } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@utils'
import { Loader } from '../Loader/Loader'

const functionButtonVariants = cva(
  'inline-flex focus-soft items-center [&_svg]:size-[--size-24] rounded overflow-hidden justify-center gap-[--space-x2] transition-all custom-paragraph-1 disabled:text-[--foreground-disabled] hover:text-[--accent-hover]',
  {
    variants: {
      variant: {
        primary: 'text-[--accent-default]',
        secondary: 'text-[--foreground-default]',
        tertiary: 'text-[--foreground-muted]',
      },
    },
    defaultVariants: {
      variant: 'primary',
    },
  },
)

export interface FunctionButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof functionButtonVariants> {
  asChild?: boolean
  leftContent?: React.ReactNode
  rightContent?: React.ReactNode
  block?: boolean
  loading?: boolean
}

const FunctionButton = React.forwardRef<HTMLButtonElement, FunctionButtonProps>(
  ({ className, variant, leftContent, rightContent, block, asChild = false, children, loading, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    const MainChild = asChild ? Slottable : 'span'

    return (
      <Comp className={cn(functionButtonVariants({ variant, className }), block && 'w-full')} ref={ref} {...props}>
        {!loading && leftContent && <span className='icon'>{leftContent}</span>}

        <MainChild className='inline-block py-[--space-0-5]'>
          {loading ? <Loader size='sm' variant='primary' /> : children}
        </MainChild>

        {!loading && rightContent && <span className='icon'>{rightContent}</span>}
      </Comp>
    )
  },
)

FunctionButton.displayName = 'FunctionButton'

export { FunctionButton, functionButtonVariants }
