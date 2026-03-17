import { FooterLogo } from '@new_components'
import { Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

export function Footer() {
  const { t } = useTranslation()
  return (
    <footer className='flex h-auto flex-col gap-[--space-x6] border-t border-[--border-muted] bg-[--background-surface-1] p-[--space-x4] lg:h-[--size-56] lg:flex-row lg:items-center lg:justify-between lg:px-[--space-x8]'>
      <div className='footer-left flex flex-1 items-center justify-center lg:justify-start'>
        <FooterLogo maxWidth='44px' />
      </div>
      <div className='footer-center flex flex-1 items-center justify-center'>
        <div className='flex flex-wrap justify-center gap-x-[--space-x6] gap-y-[--space-x3]'>
          <Link preload={false} className='base-footnote text-[--accent-default] hover:text-[--accent-hover]' to='.'>
            {t('aboutProject')}
          </Link>
          <Link preload={false} className='base-footnote text-[--accent-default] hover:text-[--accent-hover]' to='.'>
            {t('team')}
          </Link>
          <Link preload={false} className='base-footnote text-[--accent-default] hover:text-[--accent-hover]' to='.'>
            {t('contacts')}
          </Link>
          <Link preload={false} className='base-footnote text-[--accent-default] hover:text-[--accent-hover]' to='.'>
            {t('help')}
          </Link>
        </div>
      </div>
      <div className='footer-right flex flex-1 items-center justify-center lg:justify-end'>
        <div className='flex flex-wrap justify-center gap-x-[--space-x6] gap-y-[--space-x3]'>
          <Link
            preload={false}
            className='base-footnote text-[--foreground-muted] hover:text-[--foreground-default]'
            to='.'
          >
            {t('termsOfUse')}
          </Link>
          <Link
            preload={false}
            className='base-footnote text-[--foreground-muted] hover:text-[--foreground-default]'
            to='.'
          >
            {t('privacyPolicy')}
          </Link>
        </div>
      </div>
    </footer>
  )
}
