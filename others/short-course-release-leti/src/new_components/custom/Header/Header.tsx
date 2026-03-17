import { Fragment } from 'react'
import { Button, LangSwitcher, HeaderLogo } from '@new_components'
import { useTranslation } from 'react-i18next'
import { getRouteApi } from '@tanstack/react-router'
import { ThemeToggle } from './components/ThemeToggle'

// CHANGED: Updated route path to reflect new PublicLayout hierarchy
const route = getRouteApi('/publicLayout/mainLayout')

export function Header() {
  const { t } = useTranslation()
  const navigate = route.useNavigate()
  // const { control } = useForm<{ search: string }>({ defaultValues: { search: '' } })

  function handleNavigate() {
    navigate({ to: '/login' })
  }

  return (
    <Fragment>
      <header className='header fixed-top flex h-[--header-height] items-center justify-between gap-[--space-x5] border-b border-[--border-muted] bg-[--background-surface-1] px-[--space-x4] lg:px-[--space-x8]'>
        <div className='header-left flex flex-grow items-center gap-[--space-x2] lg:gap-[--space-x8]'>
          <HeaderLogo maxWidth='58px' />
        </div>

        <div className='header-right flex items-center justify-end gap-[--space-x2] lg:gap-[--space-x8]'>
          <div className='flex items-center gap-[--space-x2] lg:gap-[--space-x4]'>
            <ThemeToggle />

            <LangSwitcher />
          </div>

          <div className='flex items-center gap-[--space-x2]'>
            <Button className='hidden lg:inline-flex' variant='outline-neutral' size='lg' onClick={handleNavigate}>
              {t('logIn')}
            </Button>
            <Button variant='primary-accent' size='lg' onClick={handleNavigate}>
              {t('joinForFree')}
            </Button>
          </div>
        </div>
      </header>
    </Fragment>
  )
}
