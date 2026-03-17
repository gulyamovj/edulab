import { cn } from '@utils'
import * as React from 'react'
import { Button } from '@new_components'
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react'

type PaginationSize = 'sm' | 'md'

interface PaginationContextType {
  size: PaginationSize
}

const PaginationContext = React.createContext<PaginationContextType | undefined>(undefined)

const PaginationProvider: React.FC<{ size: PaginationSize; children: React.ReactNode }> = ({ size, children }) => {
  return <PaginationContext.Provider value={{ size }}>{children}</PaginationContext.Provider>
}

const usePaginationContext = () => {
  const context = React.useContext(PaginationContext)
  if (!context) {
    throw new Error('usePaginationContext must be used within a PaginationProvider')
  }
  return context
}

const Pagination: React.FC<{ size?: 'sm' | 'md' } & React.ComponentProps<'nav'>> = ({
  size = 'md',
  className,
  ...props
}) => (
  <PaginationProvider size={size}>
    <nav
      role='navigation'
      aria-label='pagination'
      className={cn('mx-auto flex w-full justify-center', className)}
      {...props}
    />
  </PaginationProvider>
)

const PaginationContent = React.forwardRef<HTMLUListElement, React.ComponentProps<'ul'>>(
  ({ className, ...props }, ref) => (
    <ul ref={ref} className={cn('flex flex-row items-center gap-[--space-x2]', className)} {...props} />
  ),
)
PaginationContent.displayName = 'PaginationContent'

const PaginationItem = React.forwardRef<HTMLLIElement, React.ComponentProps<'li'>>(({ className, ...props }, ref) => {
  return (
    <li
      ref={ref}
      className={cn('inline-flex items-center justify-center [&_svg]:size-[--size-20]', className)}
      {...props}
    />
  )
})
PaginationItem.displayName = 'PaginationItem'

type PaginationButtonProps = {
  isActive?: boolean
  disabled?: boolean
} & React.PropsWithRef<React.ComponentProps<'button'>>

const PaginationButton = React.forwardRef<HTMLButtonElement, PaginationButtonProps>(
  ({ className, isActive, disabled, ...props }, ref) => {
    const { size } = usePaginationContext()

    return (
      <Button
        ref={ref}
        aria-current={isActive ? 'page' : undefined}
        aria-disabled={disabled ? 'true' : undefined}
        data-disabled={disabled ? 'true' : undefined}
        className={cn(
          'base-footnote focus-contrast inline-flex items-center justify-center rounded-md bg-transparent text-[--foreground-default] transition-colors',
          'hover:bg-[--neutral-container-default]',
          'data-[disabled=true]:pointer-events-none data-[disabled=true]:bg-transparent data-[disabled=true]:text-[--foreground-disabled]',
          isActive &&
            'bg-[--accent-default] text-[--accent-on-accent] hover:bg-[--accent-hover] focus-visible:bg-[--accent-hover] data-[disabled=true]:bg-[--accent-container-muted]',
          size === 'md' && 'size-[--size-32]',
          size === 'sm' && 'size-[--size-24]',
          className,
        )}
        {...props}
      />
    )
  },
)
PaginationButton.displayName = 'PaginationButton'

const PaginationPrevious = ({ className, ...props }: React.ComponentProps<typeof PaginationButton>) => (
  <PaginationButton aria-label='Go to previous page' className={cn('', className)} {...props}>
    <ChevronLeft className='shrink-0' />
    <span className='sr-only'>Previous</span>
  </PaginationButton>
)
PaginationPrevious.displayName = 'PaginationPrevious'

const PaginationNext = ({ className, ...props }: React.ComponentProps<typeof PaginationButton>) => (
  <PaginationButton aria-label='Go to next page' className={cn('', className)} {...props}>
    <span className='sr-only'>Next</span>
    <ChevronRight className='shrink-0' />
  </PaginationButton>
)
PaginationNext.displayName = 'PaginationNext'

const PaginationEllipsis = ({ className, ...props }: React.ComponentProps<'span'>) => {
  const { size } = usePaginationContext()
  return (
    <span
      aria-hidden
      className={cn(
        'inline-flex items-end justify-center text-[--foreground-disabled]',
        size === 'md' && 'size-[--size-32]',
        size === 'sm' && 'size-[--size-24]',
        className,
      )}
      {...props}
    >
      <MoreHorizontal className='shrink-0' />
      <span className='sr-only'>More pages</span>
    </span>
  )
}
PaginationEllipsis.displayName = 'PaginationEllipsis'

export {
  PaginationContext,
  Pagination,
  PaginationProvider,
  usePaginationContext,
  PaginationContent,
  PaginationItem,
  PaginationButton,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
}
