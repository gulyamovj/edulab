import * as React from 'react'
import { cn } from '@utils'
import { Avatar, AvatarProps, Badge, BadgeProps, Skeleton } from '@new_components'

type AvatarTextProps = {
  size: 'sm' | 'md' | 'lg'
  direction: 'horizontal' | 'vertical'
  subtitle?: string
  avatarProps?: AvatarProps
  badgeProps?: BadgeProps
  loading?: boolean
  name?: string
  src?: AvatarProps['src']
  iconProps?: {
    icon: React.ElementType
    size: string | number
  }
}

const AvatarText: React.FC<AvatarTextProps> = ({
  direction,
  badgeProps,
  avatarProps,
  iconProps,
  subtitle,
  size,
  loading,
  name,
  src,
}) => {
  const { icon: Icon, size: iconSize } = iconProps || {}

  const layoutClass = cn(
    'flex',
    direction === 'horizontal' && 'flex-row items-center justify-start gap-[--space-x2]',
    direction === 'vertical' && 'flex-col items-start justify-center gap-px',
  )

  const titleClass = cn(
    'text-[--foreground-default]',
    size === 'lg' && 'base-title-3',
    size === 'md' && 'base-headline-2',
    size === 'sm' && 'base-paragraph-2',
  )

  const subtitleClass = cn(
    'text-[--foreground-muted]',
    size === 'lg' && 'base-footnote',
    size === 'md' && 'base-caption-1',
    size === 'sm' && 'base-caption-2',
  )

  return (
    <div className='flex items-center gap-[--space-x2]'>
      <Avatar
        {...{
          fallback: name,
          showTooltip: false,
          ...(avatarProps && avatarProps),
          ...(src !== undefined ? { src } : {}),
        }}
        loading={loading}
      />

      <div className={layoutClass}>
        <Skeleton loading={loading} className='mt-1 h-[14px] w-16 rounded-sm' />
        <h3 className={cn(loading && 'sr-only', titleClass)}>{name}</h3>

        {badgeProps?.content && (
          <Badge {...badgeProps} loading={loading}>
            {badgeProps.content}
          </Badge>
        )}

        <Skeleton loading={loading} className='h-[7px] w-5 rounded-sm' />
        {subtitle && <span className={cn(loading && 'sr-only', subtitleClass)}>{subtitle}</span>}
      </div>

      {iconProps && Icon && (
        <span className='icon text-[--foreground-default]'>
          <Icon size={iconSize} />
        </span>
      )}
    </div>
  )
}

export { AvatarText }