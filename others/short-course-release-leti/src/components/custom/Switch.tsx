'use client'

import * as SwitchPrimitives from '@radix-ui/react-switch'
import { cn } from '@src/utils'
import * as React from 'react'

const size = 'sm'

/**[Full docs. (Radix UI)](https://www.radix-ui.com/primitives/docs/components/switch)
 *
 * A control that allows the user to toggle between checked and not checked.
 */
const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root>
>(({ className, ...props }, ref) => (
  <div className='inline-flex h-max px-px py-0.5'>
    <SwitchPrimitives.Root
      className={cn(
        size === 'sm' && 'h-[var(--size-20)] w-[38px]',
        //size === 'xs' && 'h-[var(--size-16)] w-[30px]',
        'inline-flex shrink-0 cursor-pointer items-center rounded-full px-0.5 transition-colors',
        'data-[state=checked]:hover:bg-[var(--accent-hover)] data-[state=unchecked]:hover:bg-[var(--border-default)]',
        'custom-focus-contrast',
        'data-[state=checked]:bg-[var(--accent-default)] data-[state=unchecked]:bg-[var(--border-soft)]',
        'data-[state=checked]:disabled:bg-[var(--background-disabled)]',
        className,
      )}
      {...props}
      ref={ref}
    >
      <SwitchPrimitives.Thumb
        className={cn(
          size === 'sm' &&
            'h-[var(--size-16)] w-[var(--size-16)] data-[state=checked]:translate-x-[calc(var(--size-16)+2px)]',
          //size === 'xs' &&
          //  'h-[var(--size-12)] w-[var(--size-12)] data-[state=checked]:translate-x-[calc(var(--size-12)+2px)]',
          'switch-shadow pointer-events-none block rounded-full bg-[var(--static-white)] transition-transform disabled:opacity-50 data-[state=unchecked]:translate-x-0',
        )}
      />
    </SwitchPrimitives.Root>
  </div>
))
Switch.displayName = SwitchPrimitives.Root.displayName

export { Switch }
