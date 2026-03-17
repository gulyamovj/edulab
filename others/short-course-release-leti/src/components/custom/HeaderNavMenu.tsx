import { cn } from '@utils'
import * as NavigationMenu from '@radix-ui/react-navigation-menu'
import * as React from 'react'

import { buttonVariants } from './Button'
import { MegaMenu } from './MegaMenu'

const HeaderNavMenu = () => {
  const [active] = React.useState(false)
  return (
    <NavigationMenu.Root className='relative'>
      <NavigationMenu.List>
        <NavigationMenu.Item>
          <NavigationMenu.Trigger
            className={cn(
              buttonVariants({ variant: 'outline-neutral', size: 'lg' }),
              active && buttonVariants({ variant: 'outline-accent', size: 'lg' }),
            )}
          >
            Courses
          </NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <MegaMenu />
          </NavigationMenu.Content>
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu.Root>
  )
}

export default HeaderNavMenu
