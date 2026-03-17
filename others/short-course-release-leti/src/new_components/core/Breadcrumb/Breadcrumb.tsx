import { Dot } from '@assets/icons'
import { Slot } from '@radix-ui/react-slot'
import { createLink } from '@tanstack/react-router'
import { cn } from '@utils'
import * as React from 'react'

const Breadcrumb = React.forwardRef<
  HTMLElement,
  React.ComponentPropsWithoutRef<'nav'> & {
    separator?: React.ReactNode
  }
>(({ ...props }, ref) => <nav ref={ref} aria-label='breadcrumb' {...props} />)
Breadcrumb.displayName = 'Breadcrumb'

const BreadcrumbList = React.forwardRef<HTMLOListElement, React.ComponentPropsWithoutRef<'ol'>>(
  ({ className, ...props }, ref) => (
    <ol ref={ref} className={cn('flex flex-wrap items-center gap-[--space-x2]', className)} {...props} />
  ),
)
BreadcrumbList.displayName = 'BreadcrumbList'

const BreadcrumbItem = React.forwardRef<HTMLLIElement, React.ComponentPropsWithoutRef<'li'>>(
  ({ className, ...props }, ref) => (
    <li ref={ref} className={cn('base-footnote inline-flex items-center py-[--space-1]', className)} {...props} />
  ),
)
BreadcrumbItem.displayName = 'BreadcrumbItem'

interface BreadcrumbLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  disabled?: boolean
  asChild?: boolean
  // Add any additional props you want to pass to the anchor element
}

const BreadcrumbLink = createLink(
  React.forwardRef<HTMLAnchorElement, BreadcrumbLinkProps>(
    ({ asChild, className, disabled, onClick, ...props }, ref) => {
      const Comp = asChild ? Slot : 'a'

      return (
        <Comp
          ref={ref}
          data-disabled={disabled}
          aria-disabled={disabled}
          onClick={(e) => {
            if (!disabled) {
              onClick && onClick(e)
              disabled && e.preventDefault()
            }
          }}
          className={cn(
            'focus-soft text-[--foreground-default] hover:text-[--accent-default] data-[disabled=true]:cursor-not-allowed',
            className,
          )}
          {...props}
        />
      )
    },
  ),
)

const BreadcrumbPage = React.forwardRef<HTMLSpanElement, React.ComponentPropsWithoutRef<'span'>>(
  ({ className, ...props }, ref) => (
    <span
      ref={ref}
      role='link'
      aria-disabled='true'
      aria-current='page'
      className={cn('text-[--foreground-muted]', className)}
      {...props}
    />
  ),
)
BreadcrumbPage.displayName = 'BreadcrumbPage'

const BreadcrumbSeparator = ({ children, className, ...props }: React.ComponentProps<'li'>) => (
  <li role='presentation' aria-hidden='true' className={cn(className, 'text-[--foreground-default]')} {...props}>
    {children ?? <Dot />}
  </li>
)
BreadcrumbSeparator.displayName = 'BreadcrumbSeparator'

//const BreadcrumbEllipsis = ({
//  className,
//  ...props
//}: React.ComponentProps<'span'>) => (
//  <span
//    role='presentation'
//    aria-hidden='true'
//    className={cn('flex h-9 w-9 items-center justify-center', className)}
//    {...props}
//  >
//    <MoreHorizontal className='h-4 w-4' />
//    <span className='sr-only'>More</span>
//  </span>
//)
//BreadcrumbEllipsis.displayName = 'BreadcrumbEllipsis'

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  //BreadcrumbEllipsis,
}
