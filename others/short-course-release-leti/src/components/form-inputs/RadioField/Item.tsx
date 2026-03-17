import { cn } from '@utils'
import { Item } from '@radix-ui/react-radio-group'
import { ComponentPropsWithRef, forwardRef } from 'react'

type Props = {} & ComponentPropsWithRef<typeof Item>

const RadioItem = forwardRef<React.ElementRef<typeof Item>, Props>(
  (props, ref) => {
    return (
      <Item
        {...props}
        ref={ref}
        className={cn(
          props.className,
          'size-[22px] cursor-default rounded-full border-2 border-[var(--border-muted)] outline-none hover:border-[var(--accent-muted)] data-[disabled]:border-[var(--background-disabled)] data-[state=checked]:border-[var(--accent-default)] data-[disabled]:bg-[var(--background-disabled)] data-[state=checked]:bg-[var(--accent-default)] data-[state=checked]:data-[disabled]:hover:border-[var(--background-disabled)] data-[state=checked]:hover:border-[var(--accent-hover)] data-[state=checked]:data-[disabled]:hover:bg-[var(--background-disabled)] data-[state=checked]:hover:bg-[var(--accent-hover)]',
        )}
      >
        {props.children}
      </Item>
    )
  },
)

RadioItem.displayName = Item.displayName

export { RadioItem }
