import React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@utils'
import { X } from 'lucide-react'

export type TagProps = {
  onClick?: () => void
  onRemove?: () => void
  children: React.ReactNode
  leftContent?: React.ReactNode
  rightContent?: React.ReactNode
  className?: string
  disabled?: boolean
} & TagVariantProps &
  Omit<React.ComponentPropsWithoutRef<'div'>, 'onClick'>

type TagVariantProps = VariantProps<typeof tagVariants>

const tagVariants = cva(
  'inline-flex border-2 focus-contrast border-transparent bg-transparent gap-[--space-1] items-center text-[--foreground-default] rounded-md transition-colors whitespace-nowrap',
  {
    variants: {
      variant: {
        primary:
          'bg-[--neutral-container-default] hover:bg-[--neutral-container-hover] focus:bg-[--neutral-container-hover]',
        outline: 'border-[--border-muted] hover:border-[--border-soft] focus:border-[--border-soft]',
        ghost: 'hover:text-[--foreground-soft] focus:text-[--foreground-soft]',
      },
      size: {
        md: 'base-footnote px-[--space-x1-5] h-[--size-28]',
        sm: 'base-caption-2 px-[--space-1] h-[--size-16]',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
)

const Tag = React.forwardRef<HTMLDivElement, TagProps>(
  ({ children, leftContent, rightContent, onClick, onRemove, variant, size, className, disabled, ...props }, ref) => {
    return (
      <div
        ref={ref}
        role='button'
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled}
        onClick={disabled ? undefined : onClick}
        className={cn(
          tagVariants({ variant, size }),
          disabled && 'pointer-events-none cursor-not-allowed bg-[--background-disabled] text-[--foreground-disabled]',
          onClick && 'cursor-pointer',
          className,
        )}
        {...props}
      >
        {leftContent && (
          <span
            className={cn(
              'icon',
              size === 'md' && '[&_svg]:size-[--size-16]',
              size === 'sm' && '[&_svg]:size-[--size-12]',
            )}
          >
            {leftContent}
          </span>
        )}

        <span className='px-0.5'>{children}</span>

        {rightContent && (
          <span
            className={cn(
              'icon',
              size === 'md' && '[&_svg]:size-[--size-16]',
              size === 'sm' && '[&_svg]:size-[--size-12]',
            )}
          >
            {rightContent}
          </span>
        )}

        {onRemove && !disabled && (
          <span
            role='button'
            onClick={(e) => {
              e.stopPropagation()
              onRemove()
            }}
            className={cn(
              'icon',
              size === 'md' && '[&_svg]:size-[--size-16]',
              size === 'sm' && '[&_svg]:size-[--size-12]',
            )}
          >
            <X aria-hidden='true' />
          </span>
        )}
      </div>
    )
  },
)

Tag.displayName = 'Tag'

export { Tag, tagVariants }
