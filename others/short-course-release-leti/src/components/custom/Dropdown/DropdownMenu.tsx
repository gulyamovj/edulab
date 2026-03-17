'use client'

import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu'

export type Props = {} & DropdownMenuPrimitive.DropdownMenuProps

/**[Full docs. (Radix UI)](https://www.radix-ui.com/primitives/docs/components/dropdown-menu) */
const DropdownMenu = (props: Props) => {
  return (
    <DropdownMenuPrimitive.Root {...props}>
      {props.children}
    </DropdownMenuPrimitive.Root>
  )
}

export { DropdownMenu }
