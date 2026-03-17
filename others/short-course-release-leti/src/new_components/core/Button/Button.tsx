import { Slot, Slottable } from '@radix-ui/react-slot'
import { cn } from '@utils'
import { type VariantProps, cva } from 'class-variance-authority'
import { Loader } from '@new_components'
import * as React from 'react'

export const buttonVariant_tw = {
  'primary-accent': `border-transparent bg-[--accent-default] text-[--accent-on-accent] hover:bg-[--accent-hover] disabled:bg-[--background-disabled] data-[disabled=true]:bg-[--background-disabled]`,
  'primary-neutral': `border-transparent bg-[--neutral-default] text-[--neutral-on-neutral] hover:bg-[--neutral-hover] disabled:bg-[--background-disabled] data-[disabled=true]:bg-[--background-disabled]`,
  'primary-success': `border-transparent bg-[--success-default] text-[--success-on-success] hover:bg-[--success-hover] disabled:bg-[--background-disabled] data-[disabled=true]:bg-[--background-disabled]`,
  'primary-warning': `border-transparent bg-[--warning-default] text-[--warning-on-warning] hover:bg-[--warning-hover] disabled:bg-[--background-disabled] data-[disabled=true]:bg-[--background-disabled]`,
  'primary-error': `border-transparent bg-[--error-default] text-[--error-on-error] hover:bg-[--error-hover] disabled:bg-[--background-disabled] data-[disabled=true]:bg-[--background-disabled]`,

  'secondary-accent': `border-transparent bg-[--accent-container-default] text-[--accent-on-container] hover:bg-[--accent-container-hover] disabled:bg-[--background-disabled] data-[disabled=true]:bg-[--background-disabled]`,
  'secondary-neutral': `border-transparent bg-[--neutral-container-default] text-[--neutral-on-container] hover:bg-[--neutral-container-hover] disabled:bg-[--background-disabled] data-[disabled=true]:bg-[--background-disabled]`,
  'secondary-success': `border-transparent bg-[--success-container-default] text-[--success-on-container] hover:bg-[--success-container-hover] disabled:bg-[--background-disabled] data-[disabled=true]:bg-[--background-disabled]`,
  'secondary-warning': `border-transparent bg-[--warning-container-default] text-[--warning-on-container] hover:bg-[--warning-container-hover] disabled:bg-[--background-disabled] data-[disabled=true]:bg-[--background-disabled]`,
  'secondary-error': `border-transparent bg-[--error-container-default] text-[--error-on-container] hover:bg-[--error-container-hover] disabled:bg-[--background-disabled] data-[disabled=true]:bg-[--background-disabled]`,

  'outline-accent': `border-[--accent-muted] bg-transparent text-[--accent-on-container] hover:bg-[--accent-container-hover] disabled:border-[--border-muted] data-[disabled=true]:border-[--border-muted]`,
  'outline-neutral': `border-[--border-muted] bg-transparent text-[--neutral-default] hover:border-[--border-soft] hover:bg-[--neutral-container-default] disabled:border-[--border-muted] data-[disabled=true]:border-[--border-muted]`,
  'outline-success': `border-[--success-muted] bg-transparent text-[--success-default] hover:border-[--success-soft] hover:bg-[--success-container-default] hover:text-[--success-hover] disabled:border-[--border-muted] data-[disabled=true]:border-[--border-muted]`,
  'outline-warning': `border-[--warning-muted] bg-transparent text-[--warning-default] hover:border-[--warning-soft] hover:bg-[--warning-container-default] hover:text-[--warning-hover] disabled:border-[--border-muted] data-[disabled=true]:border-[--border-muted]`,
  'outline-error': `border-[--error-muted] bg-transparent text-[--error-default] hover:border-[--error-soft] hover:bg-[--error-container-default] hover:text-[--error-hover] disabled:border-[--border-muted] data-[disabled=true]:border-[--border-muted]`,

  'ghost-accent': `border-transparent bg-transparent text-[--accent-on-container] hover:bg-[--accent-container-hover] focus-visible:bg-[--accent-container-hover]`,
  'ghost-neutral': `border-transparent bg-transparent text-[--neutral-default] hover:bg-[--neutral-container-default] hover:text-[--neutral-hover] focus-visible:bg-[--neutral-container-default] focus-visible:text-[--neutral-hover]`,
  'ghost-success': `border-transparent bg-transparent text-[--success-default] hover:bg-[--success-container-default] hover:text-[--success-hover] focus-visible:bg-[--success-container-default] focus-visible:text-[--success-hover]`,
  'ghost-warning': `border-transparent bg-transparent text-[--warning-default] hover:bg-[--warning-container-default] hover:text-[--warning-hover] focus-visible:bg-[--warning-container-default] focus-visible:text-[--warning-hover]`,
  'ghost-error': `border-transparent bg-transparent text-[--error-default] hover:bg-[--error-container-default] hover:text-[--error-hover] focus-visible:bg-[--error-container-default] focus-visible:text-[--error-hover]`,
} as const

const buttonVariants = cva(
  `inline-flex relative cursor-pointer focus-contrast items-center justify-center border-2 transition-colors disabled:text-[--foreground-disabled] disabled:pointer-events-none data-[disabled=true]:pointer-events-none data-[disabled=true]:text-[--foreground-disabled]
  [&>a]:inline-block [&>a]:text-center [&>a]:w-full`,
  {
    variants: {
      variant: buttonVariant_tw,
      size: {
        xl: 'base-headline-1 h-[--size-56] rounded-md px-[--space-x4] gap-[--space-x2] [&_svg]:size-[--size-24]',
        lg: 'base-headline-1 h-[--size-48] rounded-md px-[--space-x3] gap-[--space-x2] [&_svg]:size-[--size-24]',
        md: 'base-paragraph-1 h-[--size-36] rounded-md px-[--space-x2-5] gap-[--space-1] [&_svg]:size-[--size-20]',
        sm: 'base-footnote h-[--size-24] rounded px-[--space-x1-5] gap-px [&_svg]:size-[--size-16]',
      },
    },
    defaultVariants: {
      variant: 'primary-neutral',
      size: 'md',
    },
  },
)

export type ButtonProps = {
  asChild?: boolean
  loading?: boolean
  leftContent?: React.ReactNode
  rightContent?: React.ReactNode
  block?: boolean
} & VariantProps<typeof buttonVariants> &
  React.PropsWithRef<React.ComponentProps<'button'>>

function Button(
  {
    className,
    variant,
    size,
    leftContent,
    rightContent,
    asChild = false,
    block,
    children,
    loading,
    type = 'button',
    ...props
  }: ButtonProps,
  ref: React.ForwardedRef<HTMLButtonElement>,
) {
  const disabled = props.disabled
  const Comp = asChild ? Slot : 'button'
  const MainChild = asChild ? Slottable : 'span'

  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }), block && 'w-full')}
      ref={ref}
      {...props}
      type={type}
      disabled={disabled}
    >
      {!loading && leftContent && <span className='icon'>{leftContent}</span>}
      
      <MainChild className='inline-flex items-center px-[--space-1]'>
        {loading ? <Loader size='sm' variant='primary' /> : children}
      </MainChild>

      {!loading && rightContent && <span className='icon'>{rightContent}</span>}
    </Comp>
  )
}

const ForwardedButton = React.forwardRef(Button) as typeof Button & {
  displayName: string
}
Button.displayName = 'Button'

export { ForwardedButton as Button, buttonVariants }
