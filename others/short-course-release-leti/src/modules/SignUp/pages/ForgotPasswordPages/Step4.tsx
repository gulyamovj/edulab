import { Button, Link } from '@src/new_components'
import { TickCircle } from 'iconsax-react'
import { Fragment } from 'react'
import { useTranslation } from 'react-i18next'

export default function Step4() {
  const { t } = useTranslation()
  return (
    <Fragment>
      <section className='flex w-full gap-2 p-[--space-x10]'>
        <div className='mx-auto flex w-full max-w-[450px] flex-col items-center rounded-lg bg-[--background-surface-1]'>
          <div className='flex w-full flex-col items-center gap-[--space-x6] p-[--space-x6]'>
            <div className='flex w-full flex-col items-center gap-[--space-x3]'>
              <span className='text-[--success-default]'>
                <TickCircle size='40' />
              </span>

              <h2 className='base-accent-title-2 text-[--foreground-default]'>{t('passwordReset')}</h2>

              <Link className='w-full pt-[--space-x4]' to='/login'>
                <Button variant='primary-accent' block size='lg'>
                  {t('signInNow')}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Fragment>
  )
}
