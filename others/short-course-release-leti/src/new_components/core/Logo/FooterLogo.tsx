import { Link } from '@tanstack/react-router'
import { FooterBrandLogoDark, FooterBrandLogoLight } from '@src/assets/images'
import { useTheme } from '@src/context/ThemeContext'
import { SignalConsumer } from '@src/components'

type Props = {
  maxWidth?: string
}

export function FooterLogo({ maxWidth = '58px' }: Props) {
  const themeSignal = useTheme()
  return (
    <Link preload={false} className='shrink-0' to='/'>
      <SignalConsumer signal={themeSignal}>
        {({ value }) => (
          <img
            style={{ maxWidth: maxWidth }}
            className='flex w-full items-center justify-center'
            src={value === 'light' ? FooterBrandLogoLight : FooterBrandLogoDark}
            alt='Brand logotype'
          />
        )}
      </SignalConsumer>
    </Link>
  )
}
