import { Illustration2 } from '@src/assets/images/illustrations'
import { Button, LoginHeader } from '@src/new_components'
import { ErrorComponentProps, Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

export function ErrorBoundary(props: ErrorComponentProps) {
  const { t } = useTranslation()
  return (
    <>
      <LoginHeader />
      <main id='error-page'>
        <div className='h-full pb-[--space-x10] pt-[--space-x4]'>
          <div className='container-1200 h-full'>
            <div className='flex h-full flex-col items-center justify-center gap-[--space-x8] text-center'>
              <span className='icon max-w-[162px]'>
                <Illustration2 />
              </span>
              <div className='flex flex-col items-center justify-center gap-[--space-x4] text-center'>
                <h1 className='base-title-2 text-[--foreground-default]'>{props.error.message}</h1>
                <p className='base-text text-[--foreground-default]'>{props.error.name}</p>
                {props.info?.componentStack && (
                  <p className='base-text text-[--foreground-default]'>
                    <pre>
                      <code>{props.info?.componentStack}</code>
                    </pre>
                  </p>
                )}
                <div className='flex items-center justify-center pt-[--space-x2]'>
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
