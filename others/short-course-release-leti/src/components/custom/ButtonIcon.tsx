import { Slot } from '@radix-ui/react-slot'
import { cn } from '@src/utils'
import { type VariantProps, cva } from 'class-variance-authority'
import * as React from 'react'

export const variants = {
  'primary-accent': `border-[var(--static-transparent)] bg-[var(--accent-default)] text-[var(--accent-on-accent)] hover:bg-[var(--accent-hover)] disabled:bg-[var(--background-disabled)] disabled:text-[var(--foreground-disabled)]`,
  'primary-neutral': `border-[var(--static-transparent)] bg-[var(--neutral-default)] text-[var(--neutral-on-neutral)] hover:bg-[var(--neutral-hover)] disabled:bg-[var(--background-disabled)] disabled:text-[var(--foreground-disabled)]`,

  'secondary-accent': `border-[var(--static-transparent)] bg-[var(--accent-container-default)] text-[var(--accent-on-container)] hover:bg-[var(--accent-container-hover)] disabled:bg-[var(--background-disabled)] disabled:text-[var(--foreground-disabled)]`,
  'secondary-neutral': `border-[var(--static-transparent)] bg-[var(--neutral-container-default)] text-[var(--neutral-on-container)] hover:bg-[var(--neutral-container-hover)] disabled:bg-[var(--background-disabled)] disabled:text-[var(--foreground-disabled)]`,

  'outline-accent': `border-[var(--accent-muted)] bg-transparent text-[var(--accent-on-container)] hover:bg-[var(--accent-container-hover)] disabled:border-[var(--border-muted)] disabled:text-[var(--foreground-disabled)]`,
  'outline-neutral': `border-[var(--border-muted)] bg-transparent text-[var(--neutral-default)] hover:border-[var(--border-soft)] hover:bg-[var(--neutral-container-default)] disabled:border-[var(--border-muted)] disabled:text-[var(--foreground-disabled)]`,

  'ghost-accent': `border-[var(--static-transparent)] bg-transparent text-[var(--accent-on-container)] hover:bg-[var(--accent-container-hover)] focus-visible:bg-[var(--accent-container-hover)] disabled:text-[var(--foreground-disabled)]`,
  'ghost-neutral': `border-[var(--static-transparent)] bg-transparent text-[var(--neutral-default)] hover:bg-[var(--neutral-container-default)] hover:text-[var(--neutral-hover)] focus-visible:bg-[var(--neutral-container-default)] focus-visible:text-[var(--neutral-hover)] disabled:text-[var(--foreground-disabled)]`,
}
const buttonIconVariants = cva(
  `custom-focus-contrast inline-flex items-center justify-center border-2 transition-colors disabled:pointer-events-none`,
  {
    variants: {
      variant: variants,
      size: {
        xl: 'h-[var(--size-56)] w-[var(--size-56)] rounded-md',
        lg: 'h-[var(--size-48)] w-[var(--size-48)] rounded-md',
        md: 'h-[var(--size-36)] w-[var(--size-36)] rounded-md',
        sm: 'h-[var(--size-24)] w-[var(--size-24)] rounded',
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
  icon: React.ElementType
  iconVariant?: 'Linear' | 'Outline' | 'TwoTone' | 'Bulk' | 'Broken' | 'Bold'
}

const ButtonIcon = React.forwardRef<HTMLButtonElement, ButtonIconProps>(
  ({ className, variant, size, icon: Icon, iconVariant = 'Linear', asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp className={cn(buttonIconVariants({ variant, size, className }))} ref={ref} {...props}>
        <Icon size={size === 'sm' ? 16 : 24} variant={iconVariant} />
      </Comp>
    )
  },
)
ButtonIcon.displayName = 'ButtonIcon'

export { ButtonIcon, buttonIconVariants }
