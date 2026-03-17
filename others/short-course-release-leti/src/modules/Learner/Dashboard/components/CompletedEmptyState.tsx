import { Illustration1 } from '@src/assets/images/illustrations'
import { Button, Link } from '@new_components'
import { useTranslation } from 'react-i18next'

export function CompletedEmptyState() {
  const { t } = useTranslation()
  return (
    <div className='mx-auto flex max-w-[428px] flex-col items-center justify-center gap-[--space-x5] py-[--space-x10] text-center'>
      <span className='icon max-w-[170px]'>
        <Illustration1 />
      </span>
      <h3 className='base-title-2 text-[--foreground-default]'>You don't have any completed courses</h3>
      <p className='base-paragraph-1 text-[--foreground-muted]'>You have not completed in any courses yet</p>
      <Button asChild variant='secondary-neutral' size='lg'>
        <Link preload={false} to='/main'>
          {t('toMainPage')}
        </Link>
      </Button>
    </div>
  )
}
