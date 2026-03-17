import { cn } from '@utils'
import * as React from 'react'

const avatarSizes: Record<string, string> = {
  sm: 'w-[var(--size-16)] h-[var(--size-16)]',
  md: 'w-[var(--size-24)] h-[var(--size-24)]',
  lg: 'w-[var(--size-36)] h-[var(--size-36)]',
  xl: 'w-[var(--size-48)] h-[var(--size-48)]',
  '2xl': 'w-[var(--size-56)] h-[var(--size-56)]',
}
const avatarColorVariants = {
  accent:
    'bg-[var(--accent-container-default)] text-[var(--accent-on-container)] hover:bg-[var(--accent-container-hover)]',
  neutral:
    'bg-[var(--neutral-container-default)] text-[var(--neutral-on-container)] hover:bg-[var(--neutral-container-hover)]',
  info: 'bg-[var(--info-container-default)] text-[var(--info-on-container)] hover:bg-[var(--info-container-hover)]',
  error:
    'bg-[var(--error-container-default)] text-[var(--error-on-container)] hover:bg-[var(--error-container-hover)]',
  success:
    'bg-[var(--success-container-default)] text-[var(--success-on-container)] hover:bg-[var(--success-container-hover)]',
  warning:
    'bg-[var(--warning-container-default)] text-[var(--warning-on-container)] hover:bg-[var(--warning-container-hover)]',
  status01:
    'bg-[var(--status-01-container-default)] text-[var(--status-01-on-container)] hover:bg-[var(--status-01-container-hover)]',
  status02:
    'bg-[var(--status-02-container-default)] text-[var(--status-02-on-container)] hover:bg-[var(--status-02-container-hover)]',
  status03:
    'bg-[var(--status-03-container-default)] text-[var(--status-03-on-container)] hover:bg-[var(--status-03-container-hover)]',
  status04:
    'bg-[var(--status-04-container-default)] text-[var(--status-04-on-container)] hover:bg-[var(--status-04-container-hover)]',
  status05:
    'bg-[var(--status-05-container-default)] text-[var(--status-05-on-container)] hover:bg-[var(--status-05-container-hover)]',
  status06:
    'bg-[var(--status-06-container-default)] text-[var(--status-06-on-container)] hover:bg-[var(--status-06-container-hover)]',
}

const statusColorVariants = {
  success: 'bg-[var(--success-default)]',
  warning: 'bg-[var(--warning-default)]',
  error: 'bg-[var(--error-default)]',
  neutral: 'bg-[var(--neutral-default)]',
}

export interface AvatarProps<T = void> {
  /** `sm` | `md` | `lg` | `xl` | `2xl` | `string` */
  size: keyof typeof avatarSizes
  color?: keyof typeof avatarColorVariants
  statusColor?: keyof typeof statusColorVariants
  bordered?: boolean
  imageUrl?: boolean
  src?: T
}

type Props<T = void> = AvatarProps<T> &
  (T extends string ? React.ComponentProps<'img'> : React.ComponentProps<'div'>)

function Avatar<T>({
  size = 'sm',
  color = 'neutral',
  statusColor,
  className,
  src,
  bordered,
  ...props
}: Props<T>) {
  const sizeClasses = isNaN(+size) ? avatarSizes[size] : `w-${size} h-${size}`
  return (
    <div className={cn('relative', avatarSizes[size])}>
      <div
        className={cn(
          'flex flex-shrink items-center justify-center overflow-hidden rounded-full backdrop-blur',
          sizeClasses,
          bordered && 'border-2 border-[var(--background-surface-1)]',
          className,
        )}
        {...props}
      >
        {src && (
          <div>
            <img
              width={56}
              height={56}
              className='aspect-square h-full w-full rounded-full'
              src={src as string}
              alt='Avatar text'
            />
          </div>
        )}
        {!src && (
          <div
            className={cn(
              'relative inline-flex h-full w-full items-center justify-center rounded-full uppercase',
              size === 'sm' && 'base-caption-3 !text-[7px]',
              size === 'md' && 'base-caption-3',
              size === 'lg' && 'base-caption-1',
              size === 'xl' && 'base-paragraph-1',
              size === '2xl' && 'base-headline-1',
              avatarColorVariants[color],
            )}
          >
            FB
          </div>
        )}
      </div>
      {statusColor && (
        <div
          className={cn(
            'absolute inline-flex h-[var(--size-12)] w-[var(--size-12)] items-center justify-center',
            size === 'sm' && '-bottom-1 -right-1',
            size === 'md' && '-bottom-0.5 -right-0.5',
            size === 'lg' && '-bottom-px -right-px',
            size === 'xl' && 'bottom-px right-px',
            size === '2xl' && 'bottom-0.5 right-0.5',
          )}
        >
          <span
            className={cn(
              'h-[var(--size-8)] w-[var(--size-8)] rounded-full border border-[var(--background-surface-1)]',
              statusColorVariants[statusColor],
            )}
          />
        </div>
      )}
    </div>
  )
}

export { Avatar }
