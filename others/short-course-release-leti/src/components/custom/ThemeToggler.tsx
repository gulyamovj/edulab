import { Moon, Sun1 } from 'iconsax-react'
import { useTheme } from 'next-themes'

import { ButtonIcon } from './ButtonIcon'

export default function ThemeToggler() {
  const { setTheme, resolvedTheme } = useTheme()

  return (
    <ButtonIcon
      icon={resolvedTheme === 'dark' ? Sun1 : Moon}
      iconVariant='Bold'
      size='sm'
      variant='secondary-neutral'
      className='rounded-full'
      onClick={() => {
        setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
      }}
    />
  )
}
