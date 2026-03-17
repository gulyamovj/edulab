import { useTranslation } from 'react-i18next'

export default function StudyProgressEmptyState() {
  const { t } = useTranslation()

  return (
    <div className='rounded-lg border border-dashed border-[--border-muted] py-[--space-x10]'>
      <div className='mx-auto flex max-w-[535px] flex-col items-center justify-center gap-[--space-x2] text-center'>
        <h2 className='base-title-2 text-[--foreground-default]'>{t('coursesCurrentlyTaking')}</h2>
        <p className='base-paragraph-1 text-balance text-[--foreground-soft]'>{t('noAssignedCourses')}</p>
      </div>
    </div>
  )
}
