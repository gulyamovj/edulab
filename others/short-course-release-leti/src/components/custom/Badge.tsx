import { cn } from '@utils'
import { type VariantProps, cva } from 'class-variance-authority'
import * as React from 'react'

export const variants = {
  'primary-accent': 'bg-[var(--accent-default)] text-[var(--accent-on-accent)]',
  'primary-neutral':
    'bg-[var(--neutral-default)] text-[var(--neutral-on-neutral)]',
  'primary-success':
    'bg-[var(--success-default)] text-[var(--success-on-success)]',
  'primary-warning':
    'bg-[var(--warning-default)] text-[var(--warning-on-warning)]',
  'primary-error': 'bg-[var(--error-default)] text-[var(--error-on-error)]',
  'primary-info': 'bg-[var(--info-default)] text-[var(--info-on-info)]',
  'primary-status-01':
    'bg-[var(--status-01-default)] text-[var(--status-01-on-status-01)]',
  'primary-status-02':
    'bg-[var(--status-02-default)] text-[var(--status-02-on-status-02)]',
  'primary-status-03':
    'bg-[var(--status-03-default)] text-[var(--status-03-on-status-03)]',
  'primary-status-04':
    'bg-[var(--status-04-default)] text-[var(--status-04-on-status-04)]',
  'primary-status-05':
    'bg-[var(--status-05-default)] text-[var(--status-05-on-status-05)]',
  'primary-status-06':
    'bg-[var(--status-06-default)] text-[var(--status-06-on-status-06)]',

  'secondary-accent':
    'bg-[var(--accent-container-default)] text-[var(--accent-default)]',
  'secondary-neutral':
    'bg-[var(--neutral-container-default)] text-[var(--neutral-default)]',
  'secondary-success':
    'bg-[var(--success-container-default)] text-[var(--success-default)]',
  'secondary-warning':
    'bg-[var(--warning-container-default)] text-[var(--warning-default)]',
  'secondary-error':
    'bg-[var(--error-container-default)] text-[var(--error-default)]',
  'secondary-info':
    'bg-[var(--info-container-default)] text-[var(--info-default)]',
  'secondary-status-01':
    'bg-[var(--status-01-container-default)] text-[var(--status-01-default)]',
  'secondary-status-02':
    'bg-[var(--status-02-container-default)] text-[var(--status-02-default)]',
  'secondary-status-03':
    'bg-[var(--status-03-container-default)] text-[var(--status-03-default)]',
  'secondary-status-04':
    'bg-[var(--status-04-container-default)] text-[var(--status-04-default)]',
  'secondary-status-05':
    'bg-[var(--status-05-container-default)] text-[var(--status-05-default)]',
  'secondary-status-06':
    'bg-[var(--status-06-container-default)] text-[var(--status-06-default)]',
}
const badgeVariants = cva('inline-flex shrink-0 items-center justify-center', {
  variants: {
    variant: variants,
    size: {
      sm: 'base-caption-1 h-[var(--size-24)] gap-1.5 rounded-md px-2',
      xs: 'base-caption-3 h-[var(--size-16)] gap-1 rounded px-1',
    },
  },
  defaultVariants: {
    variant: 'primary-neutral',
    size: 'sm',
  },
})

export interface BadgeProps extends VariantProps<typeof badgeVariants> {
  content?: string
  dotted?: boolean
}

type Props = BadgeProps & React.HTMLAttributes<HTMLDivElement>

function Badge({
  className,
  variant,
  size,
  dotted,
  children,
  ...props
}: Props) {
  return (
    <div className={cn(badgeVariants({ variant, size, className }))} {...props}>
      {dotted && (
        <span
          className={cn('inline-block rounded-full bg-current', {
            'h-2 w-2': size === 'sm',
            'h-1.5 w-1.5': size === 'xs',
          })}
        />
      )}
      {children}
    </div>
  )
}

export { Badge, badgeVariants }
