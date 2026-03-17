import { Slot } from '@radix-ui/react-slot'
import { cn } from '@utils'
import { cva, VariantProps } from 'class-variance-authority'
import { MessageQuestion, Record, Text, VideoOctagon } from 'iconsax-react'
import { toLower } from 'ramda'
import * as React from 'react'
import { useTranslation } from 'react-i18next'

const courseStepperVariants = cva(
  'inline-flex focus-contrast items-center transition-colors px-[--space-x3] h-[--size-32] justify-center base-paragraph-1 rounded-full overflow-hidden gap-[--space-x1-5] border-2 border-transparent',
  {
    variants: {
      status: {
        CLOSED: 'bg-[--neutral-container-default] text-[--foreground-disabled] hover:bg-[--neutral-container-hover]',
        OPEN: 'bg-[--neutral-container-default] text-[--foreground-default] hover:bg-[--neutral-container-hover]',
        ACTIVE: 'bg-[--accent-container-default] text-[--accent-on-container] hover:bg-[--accent-container-hover]',
        COMPLETED:
          'bg-[--status-01-container-default] text-[--status-01-on-container] hover:bg-[--status-01-container-hover]',
      },
    },
    defaultVariants: { status: 'OPEN' },
  },
)

const buttonIcons = {
  TEXT: Text,
  VIDEO: VideoOctagon,
  QUIZ: MessageQuestion,
  OTHER: Record,
  SCORM: Text,
} as const

const buttonBorderColors = {
  OPEN: 'border-[--neutral-muted]',
  ACTIVE: 'border-[--accent-muted]',
  COMPLETED: 'border-[--status-01-muted]',
  CLOSED: '',
} as const

export type CourseStepperProps = {
  asChild?: boolean
  loading?: boolean
  variant: keyof typeof buttonIcons
  status?: 'OPEN' | 'ACTIVE' | 'COMPLETED' | 'CLOSED'
  isActive?: boolean
  isLabel?: boolean
} & VariantProps<typeof courseStepperVariants> &
  React.ButtonHTMLAttributes<HTMLButtonElement>

const CourseStepper = React.forwardRef<HTMLButtonElement, CourseStepperProps>(
  ({ className, variant, status = 'OPEN', loading, isLabel, isActive, asChild = false, ...props }, ref) => {
    const { t } = useTranslation()
    const Comp: React.ElementType = asChild ? Slot : 'button'
    const disabled = loading || props.disabled
    const Icon = buttonIcons[variant] || 'div'

    return (
      <Comp
        ref={ref}
        className={cn(courseStepperVariants({ status }), isActive && buttonBorderColors[status], className)}
        disabled={disabled}
        {...props}
      >
        <Icon size={24} variant='Bold' />
        {isLabel && <span>{t(toLower(variant))}</span>}
      </Comp>
    )
  },
)

CourseStepper.displayName = 'CourseStepper'

export { CourseStepper }
