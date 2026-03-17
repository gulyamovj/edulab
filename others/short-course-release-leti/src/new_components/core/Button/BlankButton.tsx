import { ComponentPropsWithRef, forwardRef } from 'react'

type Props = {} & ComponentPropsWithRef<'button'>

const BlankButton = forwardRef<HTMLButtonElement, Props>((props, forwardedRef) => {
  const { children, type = 'button', ...rest } = props
  return (
    <button ref={forwardedRef} className='appearance-none' type={type} {...rest}>
      {children}
    </button>
  )
})

BlankButton.displayName = 'BlankButton'

export { BlankButton }
