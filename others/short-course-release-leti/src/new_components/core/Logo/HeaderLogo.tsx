import { Link } from '@tanstack/react-router'
import { HeaderBrandLogoDark, HeaderBrandLogoLight } from '@src/assets/images'
import { useTheme } from '@src/context/ThemeContext'
import { SignalConsumer } from '@src/components'

type Props = {
  maxWidth?: string
}

export function HeaderLogo({ maxWidth = '58px' }: Props) {
  const themeSignal = useTheme()
  return (
    <Link preload={false} className='shrink-0' to='/'>
      <SignalConsumer signal={themeSignal}>
        {({ value }) => (
          <img
            style={{ maxWidth: maxWidth }}
            className='flex w-full items-center justify-center'
            src={value === 'light' ? HeaderBrandLogoLight : HeaderBrandLogoDark}
            alt='Brand logotype'
          />
        )}
      </SignalConsumer>
    </Link>
  )
}
