'use client'

import { Slot, Slottable } from '@radix-ui/react-slot'
import { cn } from '@src/utils'
import { type VariantProps, cva } from 'class-variance-authority'
import * as React from 'react'

export const buttonVariant_tw = {
  'primary-accent': `border-transparent bg-[--accent-default] text-[--accent-on-accent] hover:bg-[--accent-hover] disabled:bg-[--background-disabled] disabled:text-[--foreground-disabled]`,
  'primary-neutral': `border-transparent bg-[--neutral-default] text-[--neutral-on-neutral] hover:bg-[--neutral-hover] disabled:bg-[--background-disabled] disabled:text-[--foreground-disabled]`,
  'primary-success': `border-transparent bg-[--success-default] text-[--success-on-success] hover:bg-[--success-hover] disabled:bg-[--background-disabled] disabled:text-[--foreground-disabled]`,

  'secondary-accent': `border-transparent bg-[--accent-container-default] text-[--accent-on-container] hover:bg-[--accent-container-hover] disabled:bg-[--background-disabled] disabled:text-[--foreground-disabled]`,
  'secondary-neutral': `border-transparent bg-[--neutral-container-default] text-[--neutral-on-container] hover:bg-[--neutral-container-hover] disabled:bg-[--background-disabled] disabled:text-[--foreground-disabled]`,
  'secondary-success': `border-transparent bg-[--success-container-default] text-[--success-on-container] hover:bg-[--success-container-hover] disabled:bg-[--background-disabled] disabled:text-[--foreground-disabled]`,

  'outline-accent': `border-[--accent-muted] bg-transparent text-[--accent-on-container] hover:bg-[--accent-container-hover] disabled:border-[--border-muted] disabled:text-[--foreground-disabled]`,
  'outline-neutral': `border-[--border-muted] bg-transparent text-[--neutral-default] hover:border-[--border-soft] hover:bg-[--neutral-container-default] disabled:border-[--border-muted] disabled:text-[--foreground-disabled]`,
  'outline-success': `border-[--success-muted] bg-transparent text-[--success-default] hover:border-[--success-soft] hover:bg-[--success-container-default] hover:text-[--success-hover] disabled:border-[--border-muted] disabled:text-[--foreground-disabled]`,

  'ghost-accent': `border-transparent bg-transparent text-[--accent-on-container] hover:bg-[--accent-container-hover] focus-visible:bg-[--accent-container-hover] disabled:text-[--foreground-disabled]`,
  'ghost-neutral': `border-transparent bg-transparent text-[--neutral-default] hover:bg-[--neutral-container-default] hover:text-[--neutral-hover] focus-visible:bg-[--neutral-container-default] focus-visible:text-[--neutral-hover] disabled:text-[--foreground-disabled]`,
  'ghost-success': `border-transparent bg-transparent text-[--success-default] hover:bg-[--success-container-default] hover:text-[--success-hover] focus-visible:bg-[--success-container-default] focus-visible:text-[--success-hover] disabled:text-[--foreground-disabled]`,
} as const

const buttonVariants = cva(
  `inline-flex focus-contrast items-center justify-center gap-[--space-x2] border-2 transition-colors disabled:pointer-events-none`,
  {
    variants: {
      variant: buttonVariant_tw,
      size: {
        xl: 'base-headline-1 h-[--size-56] rounded-md px-[--space-x4]',
        lg: 'base-headline-1 h-[--size-48] rounded-md px-[--space-x3]',
        md: 'base-paragraph-1 h-[--size-36] rounded-md px-[--space-x2-5]',
        sm: 'base-footnote h-[--size-24] rounded px-[--space-x1-5]',
      },
    },
    defaultVariants: {
      variant: 'primary-neutral',
      size: 'md',
    },
  },
)

export type ButtonProps<
  LeftIcon extends React.ComponentType<any> = React.ComponentType<any>,
  RightIcon extends React.ComponentType<any> = React.ComponentType<any>,
> = {
  asChild?: boolean
  /** Loading state */
  loading?: boolean
  leftIcon?: LeftIcon
  rightIcon?: RightIcon
  rightIconProps?: RightIcon extends React.ComponentType<infer P> ? P : never
  leftIconProps?: LeftIcon extends React.ComponentType<infer P> ? P : never
  iconVariant?: 'Linear' | 'Outline' | 'TwoTone' | 'Bulk' | 'Broken' | 'Bold'
  block?: boolean
} & VariantProps<typeof buttonVariants> &
  React.PropsWithRef<React.ComponentProps<'button'>>

/** Button component */
function Button<LeftIconProps extends React.ComponentType<any>, RightIconProps extends React.ComponentType<any>>({
  className,
  variant,
  size,
  loading,
  asChild = false,
  iconVariant = 'Linear',
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  leftIconProps,
  rightIconProps,
  block,
  ref,
  children,
  ...props
}: ButtonProps<LeftIconProps, RightIconProps>) {
  const disabled = loading || props.disabled
  const Comp = asChild ? Slot : 'button'
  const MainChild = asChild ? Slottable : 'span'
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }), block && 'w-full')}
      ref={ref}
      {...props}
      disabled={disabled}
    >
      {LeftIcon && <LeftIcon size={size === 'sm' ? 16 : 24} {...(leftIconProps && (leftIconProps as any))} />}
      {loading ? 'Loading...' : children && <MainChild className='inline-block px-1'>{children}</MainChild>}
      {RightIcon && <RightIcon size={size === 'sm' ? 16 : 24} {...(rightIconProps && (rightIconProps as any))} />}
    </Comp>
  )
}

const ForwardedButton = React.forwardRef(Button) as typeof Button & {
  displayName: string
}
Button.displayName = 'Button'

export { ForwardedButton as Button, buttonVariants }
