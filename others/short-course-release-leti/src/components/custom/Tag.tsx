import { cn } from '@src/utils'
import { type VariantProps, cva } from 'class-variance-authority'
import { forwardRef } from 'react'

export const variants_tw = {
  variant: {
    primary:
      'focus-visible:bg-[var(--neutral-container-hover)] border-[var(--static-transparent)] bg-[var(--neutral-container-default)] hover:bg-[var(--neutral-container-hover)] disabled:bg-[var(--background-disabled)]',
    outline:
      'bg-[var(--static-transparent)] border-[var(--border-muted)] hover:border-[var(--border-soft)] focus-visible:border-[var(--border-soft)] disabled:bg-[var(--background-disabled)] disabled:border-[var(--static-transparent)]',
    ghost:
      'bg-[var(--static-transparent)] border-[var(--static-transparent)] hover:bg-[var(--neutral-container-default)] disabled:bg-[var(--background-disabled)]',
  },
  size: {
    md: 'base-footnote',
    sm: 'base-caption-2',
  },
}

const tagVariants = cva(
  'custom-focus-contrast flex items-center gap-[var(--space-1)] rounded-md border-2 border-solid px-[var(--space-x1-5)] text-[var(--foreground-default)] disabled:text-[var(--foreground-disabled)]',
  {
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
    variants: variants_tw,
  },
)

type Props = {} & React.ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof tagVariants>

const Tag = forwardRef<HTMLButtonElement, Props>(({ className, variant, size, ...props }, ref) => {
  return (
    <button ref={ref} className={cn(tagVariants({ variant, size }), className)} {...props}>
      {props.children}
    </button>
  )
})

Tag.displayName = 'Tag'

export { Tag, tagVariants }
