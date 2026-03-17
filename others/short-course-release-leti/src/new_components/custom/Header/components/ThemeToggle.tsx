import { ButtonIcon } from '@new_components'
import { SignalConsumer } from '@src/components'
import { useTheme, useThemeUpdater } from '@src/context/ThemeContext'
import { Moon, Sun1 } from 'iconsax-react'

export function ThemeToggle() {
  const themeSignal = useTheme()
  const setTheme = useThemeUpdater()

  return (
    <ButtonIcon
      variant='ghost-neutral'
      size='md'
      onClick={() => {
        const currentTheme = themeSignal.value
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark'
        setTheme(nextTheme)
      }}
      icon={
        <SignalConsumer signal={themeSignal}>
          {({ value }) => (value === 'dark' ? <Sun1 variant='Bold' /> : <Moon variant='Bold' />)}
        </SignalConsumer>
      }
    />
  )
}
