import { Slot } from '@radix-ui/react-slot'
import { cn } from '@src/utils'
import { type VariantProps, cva } from 'class-variance-authority'
import * as React from 'react'
import { Loader } from '../Loader/Loader'

export const variants = {
  'primary-accent': `border-transparent bg-[--accent-default] text-[--accent-on-accent] hover:bg-[--accent-hover]`,
  'primary-neutral': `border-transparent bg-[--neutral-default] text-[--neutral-on-neutral] hover:bg-[--neutral-hover]`,
  'primary-surface': `border-transparent bg-[--background-surface-1] text-[--foreground-default] hover:bg-[--neutral-container-default]`,
  'primary-success': `border-transparent bg-[--neutral-default] text-[--neutral-on-neutral] hover:bg-[--neutral-hover]`,

  'secondary-accent': `border-transparent bg-[--accent-container-default] text-[--accent-on-container] hover:bg-[--accent-container-hover]`,
  'secondary-neutral': `border-transparent bg-[--neutral-container-default] text-[--neutral-on-container] hover:bg-[--neutral-container-hover]`,
  'secondary-surface': `border-transparent bg-[--background-surface-3] text-[--foreground-default] hover:bg-[--neutral-container-hover]`,
  'secondary-success': `border-transparent bg-[--success-container-default] text-[--success-on-container] hover:bg-[--success-container-hover]`,

  'outline-accent': `border-[--accent-muted] bg-transparent text-[--accent-on-container] hover:bg-[--accent-container-hover] disabled:border-[--border-muted] disabled:bg-transparent`,
  'outline-neutral': `border-[--border-muted] bg-transparent text-[--neutral-default] hover:border-[--border-soft] hover:bg-[--neutral-container-default] disabled:border-[--border-muted] disabled:bg-transparent`,
  'outline-surface': `border-[--background-surface-1] bg-transparent text-[--foreground-default] hover:border-[--background-surface-2] hover:bg-[--neutral-container-default] disabled:border-[--border-muted] disabled:bg-transparent`,
  'outline-success': `border-[--success-muted] bg-transparent text-[--success-default] hover:bg-[--success-container-default] hover:border-[--success-soft] disabled:border-[--border-muted] disabled:bg-transparent`,

  'ghost-accent': `border-transparent bg-transparent text-[--accent-on-container] hover:bg-[--accent-container-hover] focus-visible:bg-[--accent-container-hover] disabled:bg-transparent`,
  'ghost-neutral': `border-transparent bg-transparent text-[--neutral-default] hover:bg-[--neutral-container-default] hover:text-[--neutral-hover] focus-visible:bg-[--neutral-container-default] focus-visible:text-[--neutral-hover] disabled:bg-transparent`,
  'ghost-surface': `border-transparent bg-transparent text-[--foreground-default] hover:bg-[--neutral-container-default] focus-visible:bg-[--neutral-container-default] disabled:bg-transparent`,
  'ghost-success': `border-transparent bg-transparent text-[--success-default] hover:bg-[--success-container-default] hover:text-[--success-hover] focus-visible:bg-[--success-container-default] disabled:bg-transparent`,
}
const buttonIconVariants = cva(
  `focus-contrast inline-flex items-center justify-center border-2 transition-colors disabled:pointer-events-none disabled:bg-[--background-disabled] disabled:text-[--foreground-disabled]`,
  {
    variants: {
      variant: variants,
      size: {
        xl: 'size-[--size-56] rounded-md [&_svg]:size-[--size-24]',
        lg: 'size-[--size-48] rounded-md [&_svg]:size-[--size-24]',
        md: 'size-[--size-36] rounded-md [&_svg]:size-[--size-20]',
        sm: 'size-[--size-24] rounded [&_svg]:size-[--size-16]',
      },
    },
    defaultVariants: {
      variant: 'primary-neutral',
      size: 'md',
    },
  },
)

export interface ButtonIconProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonIconVariants> {
  asChild?: boolean
  icon: React.ReactNode
  loading?: boolean
}

const ButtonIcon = React.forwardRef<HTMLButtonElement, ButtonIconProps>(
  ({ className, variant, size = 'md', icon, loading, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp className={cn(buttonIconVariants({ variant, size, className }))} ref={ref} {...props}>
        {loading ? <Loader size='md' variant='primary' /> : <span className='icon'>{icon}</span>}
      </Comp>
    )
  },
)
ButtonIcon.displayName = 'ButtonIcon'

export { ButtonIcon, buttonIconVariants }
