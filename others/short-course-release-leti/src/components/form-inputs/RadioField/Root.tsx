import { cn } from '@utils'
import { Root } from '@radix-ui/react-radio-group'
import { ComponentPropsWithRef, forwardRef } from 'react'

type Props = {} & ComponentPropsWithRef<typeof Root>

/**[Full docs. (Radix UI)](https://www.radix-ui.com/primitives/docs/components/radio-group)
 *
 * A set of checkable buttons—known as radio buttons—where no more than one of the buttons can be checked at a time.
 */
const RadioRoot = forwardRef<React.ElementRef<typeof Root>, Props>(
  (props, ref) => {
    return (
      <Root {...props} ref={ref} className={cn(props.className, '')}>
        {props.children}
      </Root>
    )
  },
)

RadioRoot.displayName = Root.displayName

export { RadioRoot }
