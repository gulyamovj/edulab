import { Fragment } from 'react'
import { Link, HeaderLogo, Separator } from '@new_components'
import { useTranslation } from 'react-i18next'
import ProfileDropdownMenu from './components/ProfileDropdownMenu'
import { useAuthorize } from '@hooks'
import { Controller, useForm } from 'react-hook-form'

export function AuthorizedHeader() {
  const { amI } = useAuthorize()

  const { t } = useTranslation()
  //const { control } = useForm<{ search: string }>({ defaultValues: { search: '' } })

  return (
    <Fragment>
      <header className='header fixed-top flex h-[--header-height] items-center justify-between gap-[--space-x5] border-b border-[--border-muted] bg-[--background-surface-1] px-[--space-x4] lg:px-[--space-x8]'>
        <div className='header-left flex flex-grow items-center gap-[--space-x2] lg:gap-[--space-x8]'>
          <HeaderLogo maxWidth='58px' />
        </div>
        <div className='header-right flex items-center justify-end gap-[--space-x4] lg:gap-[--space-x8]'>
          <div className='flex items-center gap-[--space-x8]'>
            {amI(['ADMIN', 'SUPER_ADMIN']) ? (
              <Link
                preload={false}
                className='base-headline-2 text-[--foreground-muted] hover:text-[--foreground-default]'
                to='/admin/panel/analytics'
              >
                {t('adminPanel')}
              </Link>
            ) : null}

            {amI('STUDENT') ? (
              <Link
                preload={false}
                className='base-headline-2 hidden text-[--foreground-muted] hover:text-[--foreground-default] lg:block'
                to='/learner/dashboard'
              >
                {t('myLearning')}
              </Link>
            ) : null}

            {amI('TEACHER') ? (
              <Link
                preload={false}
                className='base-headline-2 text-[--foreground-muted] hover:text-[--foreground-default]'
                to='/teacher/dashboard'
              >
                {t('teaching')}
              </Link>
            ) : null}
          </div>

          <Separator orientation='vertical' className='hidden h-[24px] lg:block' />

          <div className='flex items-center gap-[--space-x8]'>
            <ProfileDropdownMenu />
          </div>
        </div>
      </header>
    </Fragment>
  )
}
