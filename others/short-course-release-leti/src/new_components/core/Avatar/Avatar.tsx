import * as React from 'react'
import * as AvatarPrimitive from '@radix-ui/react-avatar'
import { AvatarImagePlaceholder } from '@src/assets/images'
import { cn } from '@utils'
import { cva, VariantProps } from 'class-variance-authority'
import { Skeleton } from '../Skeleton/Skeleton'
import { Tooltip, TooltipTrigger, TooltipContent } from '../Tooltip/Tooltip'
import { X } from 'lucide-react'

export type AvatarProps = {
  size?: VariantProps<typeof avatarVariants>['size']
  src?: string | null
  alt?: string
  fallback?: string
  loading?: boolean
  status?: keyof typeof statusColorVariants
  fallbackColor?: keyof typeof fallbackColorVariants
  bordered?: boolean
  onRemove?: () => void
  showTooltip?: boolean
} & React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Root>

type AvatarGroupProps = {
  children: React.ReactNode
  className?: string
}

const avatarVariants = cva('shrink-0 flex items-center justify-center rounded-full border-transparent', {
  variants: {
    size: {
      sm: 'size-[--size-16]',
      md: 'size-[--size-24]',
      lg: 'size-[--size-36]',
      xl: 'size-[--size-48]',
      '2xl': 'size-[--size-56]',
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

const fallbackColorVariants = {
  accent: 'bg-[--accent-container-default] text-[--accent-on-container] hover:bg-[--accent-container-hover]',
  neutral: 'bg-[--neutral-container-default] text-[--neutral-on-container] hover:bg-[--neutral-container-hover]',
  info: 'bg-[--info-container-default] text-[--info-on-container] hover:bg-[--info-container-hover]',
  error: 'bg-[--error-container-default] text-[--error-on-container] hover:bg-[--error-container-hover]',
  success: 'bg-[--success-container-default] text-[--success-on-container] hover:bg-[--success-container-hover]',
  warning: 'bg-[--warning-container-default] text-[--warning-on-container] hover:bg-[--warning-container-hover]',
  'status-01':
    'bg-[--status-01-container-default] text-[--status-01-on-container] hover:bg-[--status-01-container-hover]',
  'status-02':
    'bg-[--status-02-container-default] text-[--status-02-on-container] hover:bg-[--status-02-container-hover]',
  'status-03':
    'bg-[--status-03-container-default] text-[--status-03-on-container] hover:bg-[--status-03-container-hover]',
  'status-04':
    'bg-[--status-04-container-default] text-[--status-04-on-container] hover:bg-[--status-04-container-hover]',
  'status-05':
    'bg-[--status-05-container-default] text-[--status-05-on-container] hover:bg-[--status-05-container-hover]',
  'status-06':
    'bg-[--status-06-container-default] text-[--status-06-on-container] hover:bg-[--status-06-container-hover]',
}

const statusColorVariants = {
  success: 'bg-[--success-default]',
  warning: 'bg-[--warning-default]',
  error: 'bg-[--error-default]',
  neutral: 'bg-[--neutral-default]',
}

const Avatar = React.forwardRef<React.ElementRef<typeof AvatarPrimitive.Root>, AvatarProps>(
  (
    {
      className,
      size = 'md',
      status,
      fallbackColor = 'neutral',
      bordered,
      src,
      alt,
      fallback,
      loading,
      onRemove,
      showTooltip = false,
      ...props
    },
    ref,
  ) => {
    const [sourceFailed, setSourceFailed] = React.useState(false)
    const [placeholderFailed, setPlaceholderFailed] = React.useState(false)
    const fallbackText = fallback?.trim() ? fallback : 'User Avatar'

    React.useEffect(() => {
      // Reset error state when source changes so a new valid src can render.
      setSourceFailed(false)
      setPlaceholderFailed(false)
    }, [src])

    const hasSource = Boolean(src)
    const imageSrc = !hasSource ? null : !sourceFailed ? src : !placeholderFailed ? AvatarImagePlaceholder : null
    const showFallback = !imageSrc

    const avatarContent = (
      <div className='relative inline-flex hover:z-10'>
        <AvatarPrimitive.Root
          ref={ref}
          className={cn(
            avatarVariants({ size }),
            bordered && (size === 'sm' ? 'border' : 'border-2'),
            bordered && 'border-[--background-surface-1]',
            className,
          )}
          aria-label={alt ?? fallbackText}
          {...props}
        >
          <Skeleton loading={loading} className={cn(avatarVariants({ size }), 'rounded-full')} />

          {loading ? null : !showFallback ? (
            <img
              src={imageSrc || undefined}
              alt={alt ?? fallbackText}
              loading='lazy'
              onError={() => {
                if (!sourceFailed) {
                  setSourceFailed(true)
                  return
                }

                setPlaceholderFailed(true)
              }}
              className='aspect-square h-full w-full rounded-full object-cover object-center'
            />
          ) : (
            <span
              className={cn(
                'flex h-full w-full items-center justify-center rounded-full uppercase backdrop-blur',
                fallbackColorVariants[fallbackColor],
                size === 'sm' && 'base-caption-3 !text-[7px]',
                size === 'md' && 'base-caption-3',
                size === 'lg' && 'base-caption-1',
                size === 'xl' && 'base-paragraph-1',
                size === '2xl' && 'base-headline-1',
              )}
            >
              {(() => {
                const words = fallbackText.split(' ').filter(Boolean)
                if (words.length === 0) return ''
                if (words.length === 1) return words[0].charAt(0)
                return words[0].charAt(0) + words[words.length - 1].charAt(0)
              })()}
            </span>
          )}
        </AvatarPrimitive.Root>

        {status && (
          <span
            className={cn(
              'absolute size-[--size-8] rounded-full border border-[--background-surface-1]',
              size === 'sm' && '-bottom-[3px] -right-[3px]',
              size === 'md' && '-bottom-px -right-px',
              size === 'lg' && 'bottom-0 right-0',
              size === 'xl' && 'bottom-[2px] right-[2px]',
              size === '2xl' && 'bottom-[3px] right-[3px]',
              statusColorVariants[status],
            )}
          />
        )}

        {onRemove && (
          <button
            type='button'
            onClick={onRemove}
            className={cn(
              'absolute inset-0 z-10 flex items-center justify-center rounded-full bg-black/60 text-[--static-white] opacity-0 transition-opacity hover:opacity-100 [&_svg]:size-[--size-16]',
            )}
          >
            <X className='h-full w-full' />
          </button>
        )}
      </div>
    )

    if (showTooltip) {
      return (
        <Tooltip>
          <TooltipTrigger asChild>{avatarContent}</TooltipTrigger>
          <TooltipContent
            side='top'
            className='rounded-md bg-[--background-surface-2] p-[--space-x3] base-headline-2 text-[--foreground-default] shadow-lg'
          >
            {fallbackText}
          </TooltipContent>
        </Tooltip>
      )
    }

    return avatarContent
  },
)
Avatar.displayName = 'Avatar'

const AvatarGroup: React.FC<AvatarGroupProps> = ({ children, className }) => (
  <div className={cn('flex -space-x-2', className)}>{children}</div>
)

export { Avatar, AvatarGroup }
