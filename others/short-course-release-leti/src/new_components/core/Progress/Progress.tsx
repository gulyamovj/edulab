import * as ProgressPrimitive from '@radix-ui/react-progress'
import { cn } from '@src/utils'
import * as React from 'react'

export type ProgressProps = {
  value: number
  size?: number
  strokeWidth?: number
  className?: string
  lock?: boolean
  strokeColor?: string
}

const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root> & ProgressProps
>(({ className, value, ...props }, ref) => {
  const calcValue = 100 - (value || 0)

  return (
    <ProgressPrimitive.Root
      ref={ref}
      className={cn(
        'relative h-[4px] w-full overflow-hidden rounded-[10px] bg-[--neutral-container-default]',
        className,
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        className='h-full w-full flex-1 bg-[--success-default] transition-all'
        style={{ transform: `translateX(-${calcValue}%)` }}
      />
    </ProgressPrimitive.Root>
  )
})
Progress.displayName = ProgressPrimitive.Root.displayName

const CircleProgress = React.forwardRef<SVGSVGElement, ProgressProps>(
  ({ value, lock, size = 32, strokeWidth = 4, className, strokeColor = '--success-default' }, ref) => {
    const radius = (size - strokeWidth) / 2
    const circumference = 2 * Math.PI * radius
    const lockedValue = React.useMemo(() => {
      return value
    }, [lock])
    const offset = lock ? lockedValue : circumference - (value / 100) * circumference

    return (
      <svg ref={ref} width={size} height={size} className={cn('rotate-[-90deg]', className)}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke='var(--neutral-container-default)'
          strokeWidth={strokeWidth}
          fill='none'
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={`var(${strokeColor})`}
          strokeWidth={strokeWidth}
          fill='none'
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.3s ease' }}
        />
      </svg>
    )
  },
)

CircleProgress.displayName = 'CircleProgress'

export { Progress, CircleProgress }
