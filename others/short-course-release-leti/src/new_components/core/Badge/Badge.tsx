import { cn } from '@utils'
import { type VariantProps, cva } from 'class-variance-authority'
import * as React from 'react'
import { Skeleton } from '../Skeleton/Skeleton'

export const variants_tw = {
  'primary-accent': 'bg-[--accent-default] text-[--accent-on-accent]',
  'primary-neutral': 'bg-[--neutral-default] text-[--neutral-on-neutral]',
  'primary-success': 'bg-[--success-default] text-[--success-on-success]',
  'primary-warning': 'bg-[--warning-default] text-[--warning-on-warning]',
  'primary-error': 'bg-[--error-default] text-[--error-on-error]',
  'primary-info': 'bg-[--info-default] text-[--info-on-info]',
  'primary-status-01': 'bg-[--status-01-default] text-[--status-01-on-status-01]',
  'primary-status-02': 'bg-[--status-02-default] text-[--status-02-on-status-02]',
  'primary-status-03': 'bg-[--status-03-default] text-[--status-03-on-status-03]',
  'primary-status-04': 'bg-[--status-04-default] text-[--status-04-on-status-04]',
  'primary-status-05': 'bg-[--status-05-default] text-[--status-05-on-status-05]',
  'primary-status-06': 'bg-[--status-06-default] text-[--status-06-on-status-06]',

  'secondary-accent': 'bg-[--accent-container-default] text-[--accent-default]',
  'secondary-neutral': 'bg-[--neutral-container-default] text-[--neutral-default]',
  'secondary-success': 'bg-[--success-container-default] text-[--success-default]',
  'secondary-warning': 'bg-[--warning-container-default] text-[--warning-default]',
  'secondary-error': 'bg-[--error-container-default] text-[--error-default]',
  'secondary-info': 'bg-[--info-container-default] text-[--info-default]',
  'secondary-status-01': 'bg-[--status-01-container-default] text-[--status-01-default]',
  'secondary-status-02': 'bg-[--status-02-container-default] text-[--status-02-default]',
  'secondary-status-03': 'bg-[--status-03-container-default] text-[--status-03-default]',
  'secondary-status-04': 'bg-[--status-04-container-default] text-[--status-04-default]',
  'secondary-status-05': 'bg-[--status-05-container-default] text-[--status-05-default]',
  'secondary-status-06': 'bg-[--status-06-container-default] text-[--status-06-default]',
}
const badgeVariants = cva('inline-flex shrink-0 items-center justify-center', {
  variants: {
    variant: variants_tw,
    size: {
      sm: 'base-caption-1 min-h-[--size-24] min-w-[--size-24] gap-[--space-x1-5] rounded-md px-[--space-x2]',
      xs: 'base-caption-3 min-h-[--size-16] min-w-[--size-16] gap-[--space-1] rounded px-[--space-1]',
    },
  },
  defaultVariants: {
    variant: 'primary-neutral',
    size: 'sm',
  },
})

export interface BadgeProps extends VariantProps<typeof badgeVariants> {
  content?: string
  leftContent?: React.ReactNode
  loading?: boolean
  type?: 'circle'
}

type Props = BadgeProps & React.HTMLAttributes<HTMLDivElement>

function Badge({ className, variant, size, leftContent, children, loading, ...props }: Props) {
  return loading ? (
    <Skeleton
      loading={loading}
      className={cn(badgeVariants({ size }), 'w-[44px] rounded-sm bg-[--background-surface-4]')}
    />
  ) : (
    <div className={cn(badgeVariants({ variant, size, className }))} {...props}>
      {leftContent && (
        <span
          className={cn(
            'icon',
            size === 'sm' && '[&_svg]:size-[--size-14]',
            size === 'xs' && '[&_svg]:size-[--size-12]',
          )}
        >
          {leftContent}
        </span>
      )}
      {children}
    </div>
  )
}

export { Badge, badgeVariants }
