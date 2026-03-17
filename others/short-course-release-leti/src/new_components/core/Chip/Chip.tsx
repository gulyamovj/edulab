import {
  Item as ToggleGroupItem,
  Root as ToggleGroupRoot,
  ToggleGroupSingleProps,
  type ToggleGroupItemProps,
} from '@radix-ui/react-toggle-group'
import { cn } from '@src/utils'
import { type VariantProps, cva } from 'class-variance-authority'
import * as React from 'react'

export const chipVariants_tw = {
  variant: {
    primary: `
      border-transparent bg-[--neutral-container-default] text-[--foreground-default]
      hover:bg-[--neutral-container-hover]
      focus:bg-[--neutral-container-hover]

      data-[state=on]:bg-[--accent-default] data-[state=on]:text-[--accent-on-accent]
      data-[state=on]:hover:bg-[--accent-hover]
      data-[state=on]:focus:bg-[--accent-hover]
      data-[state=on]:disabled:bg-[--accent-container-soft]
    `,

    neutral: `
      border-transparent bg-[--neutral-container-default] text-[--foreground-default]
      hover:bg-[--neutral-container-hover]
      focus:bg-[--neutral-container-hover]

      data-[state=on]:bg-[--neutral-active] data-[state=on]:text-[--neutral-on-neutral]
      data-[state=on]:hover:bg-[--neutral-default]
      data-[state=on]:focus:bg-[--neutral-default]
      data-[state=on]:disabled:bg-[--neutral-container-default]`,

    outline: `
      border-[--border-muted] bg-transparent text-[--foreground-default]
      hover:bg-[--accent-container-soft] hover:border-[--accent-soft]
      focus:bg-[--accent-container-soft] focus:border-[--accent-soft]

      data-[state=on]:bg-[--accent-default] data-[state=on]:text-[--accent-on-accent] data-[state=on]:border-transparent
      data-[state=on]:hover:bg-[--accent-hover]
      data-[state=on]:focus:bg-[--accent-hover]
      data-[state=on]:disabled:bg-[--accent-container-soft]`,

    ghost: `
      border-transparent bg-transparent text-[--foreground-soft]
      hover:bg-[--neutral-container-default] hover:text-[--foreground-default]
      focus:bg-[--neutral-container-default] focus:text-[--foreground-default]
      disabled:bg-transparent

      data-[state=on]:bg-[--neutral-container-default] data-[state=on]:text-[--foreground-default]
      data-[state=on]:hover:bg-[--neutral-container-hover]
      data-[state=on]:focus:bg-[--neutral-container-hover]
      data-[state=on]:disabled:bg-[--neutral-container-soft]`,
  },
}

const chipVariants = cva(
  `custom-paragraph-1 transition-colors duration-300 focus-contrast inline-flex h-[--size-32] shrink-0 items-center justify-center gap-[--space-x2] rounded-full border-2 px-[--space-x3]
  disabled:cursor-not-allowed disabled:bg-[--background-disabled] disabled:text-[--foreground-disabled] disabled:border-transparent 
  data-[state=on]:disabled:text-[--foreground-disabled] data-[state=on]:disabled:border-transparent`,
  {
    variants: chipVariants_tw,
    defaultVariants: {
      variant: 'neutral',
    },
  },
)

export interface ChipProps extends ToggleGroupItemProps, VariantProps<typeof chipVariants> {
  leftContent?: React.ReactNode
}

interface ChipGroupProps extends Omit<ToggleGroupSingleProps, 'type'> {
  className?: string
}

const Chip: React.FC<ChipProps> = ({ className, variant, leftContent, children, ...props }) => {
  return (
    <ToggleGroupItem className={cn(chipVariants({ variant }), className)} {...props}>
      {leftContent && <span className='flex items-center'>{leftContent}</span>}
      {children}
    </ToggleGroupItem>
  )
}

const ChipGroup: React.FC<React.PropsWithChildren<ChipGroupProps>> = ({ children, className, ...props }) => {
  return (
    <ToggleGroupRoot type='single' className={cn('flex gap-[--space-x2]', className)} {...props}>
      {children}
    </ToggleGroupRoot>
  )
}

export { Chip, ChipGroup, chipVariants }
