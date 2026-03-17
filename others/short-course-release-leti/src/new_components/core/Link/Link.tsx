import { cn } from '@utils'
import { ForwardedRef, forwardRef } from 'react'
import { createLink, LinkComponentProps } from '@tanstack/react-router'

interface BasicLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  // Add any additional props you want to pass to the anchor element
  disabled?: boolean
  loading?: boolean
}

const BasicLinkComponent = forwardRef<HTMLAnchorElement, BasicLinkProps>(
  ({ disabled = false, onClick, loading, ...props }, ref) => {
    return loading ? (
      <span
        data-disabled={disabled}
        aria-disabled={disabled}
        className={cn('data-[disabled=true]:cursor-not-allowed', props.className)}
        {...props}
      >
        Loading...
      </span>
    ) : (
      <a
        ref={ref}
        data-disabled={disabled}
        aria-disabled={disabled}
        onClick={(e) => {
          if (!disabled) {
            onClick && onClick(e)
            disabled && e.preventDefault()
          }
        }}
        {...props}
        className={cn('data-[disabled=true]:cursor-not-allowed', props.className)}
      />
    )
  },
)

const CreatedLinkComponent = createLink(BasicLinkComponent)

export const CustomLink = forwardRef<ForwardedRef<HTMLAnchorElement>, LinkComponentProps<typeof BasicLinkComponent>>(
  (props, ref) => {
    return <CreatedLinkComponent ref={ref} preload={'intent'} {...props} />
  },
)

export { CustomLink as Link }
