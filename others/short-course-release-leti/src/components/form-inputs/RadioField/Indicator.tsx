import { cn } from '@utils'
import { Indicator } from '@radix-ui/react-radio-group'
import { ComponentPropsWithRef, forwardRef } from 'react'

type Props = {} & ComponentPropsWithRef<typeof Indicator>

const RadioIndicator = forwardRef<React.ElementRef<typeof Indicator>, Props>(
  (props, ref) => {
    return (
      <Indicator
        {...props}
        ref={ref}
        className={cn(
          props.className,
          'relative flex size-full items-center justify-center after:block after:size-[8px] after:rounded-full after:bg-white data-[disabled]:after:bg-[var(--foreground-disabled)]',
        )}
      >
        {props.children}
      </Indicator>
    )
  },
)

RadioIndicator.displayName = Indicator.displayName

export { RadioIndicator }
