import { Illustration1 } from '@src/assets/images/illustrations'
import { Button, Link } from '@src/new_components'
import { Plus } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function PublishedEmptyState() {
  const { t } = useTranslation()
  return (
    <div className='mx-auto flex max-w-[428px] flex-col items-center justify-center gap-[--space-x5] py-[--space-x10] text-center'>
      <span className='icon max-w-[170px]'>
        <Illustration1 />
      </span>
      <h3 className='base-title-2 text-[--foreground-default]'>You have not yet created a course</h3>
      <p className='base-paragraph-1 text-[--foreground-muted]'>To create a course click the button</p>

      <Button asChild size='lg' variant='secondary-neutral' leftContent={<Plus />}>
        <Link to='/course/create/info'>{t('newCourse')}</Link>
      </Button>
    </div>
  )
}
