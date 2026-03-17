import { Illustration404, Text404 } from '@src/assets/images/illustrations'
import { LoginHeader } from '../Header'
import { Button } from '@src/new_components'
import { Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

export const ErrorPage404 = () => {
  const { t } = useTranslation()
  return (
    <>
      <LoginHeader />
      <main id='error-page'>
        <div className='h-full pb-[--space-x10] pt-[--space-x4]'>
          <div className='container-1200 h-full'>
            <div className='flex h-full flex-col items-center justify-center gap-[--space-x8] text-center'>
              <span className='icon max-w-[201px]'>
                <Illustration404 />
              </span>
              <span className='icon max-w-[251px]'>
                <Text404 />
              </span>
              <h1 className='base-accent-title-1 text-[--foreground-default]'>Page Not Found</h1>
              <div className='flex flex-col items-center justify-center gap-[--space-x4] text-center'>
                <h2 className='base-title-2 text-[--foreground-default]'>
                  🦉 Uh-oh! This page must have dozed off during a late-night study session.
                </h2>
                <p className='base-text text-[--foreground-default]'>
                  But don't worry, you can always go back and keep learning.
                </p>
                <div className='flex items-center justify-center pt-[--space-x4]'>
                  <Button asChild variant='primary-accent'>
                    <Link to='/main'>{t('goToHomePage')}</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
