import { InputField } from '@/new_components'
import { Controller, useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { LessonSteps } from '../components/LessonSteps'
import { CourseCreateFormType } from '../constants/type'
import { useCurrentIndices } from '../hooks'

export default function ChapterFiller() {
  const { t } = useTranslation()
  const { control } = useFormContext<CourseCreateFormType>()
  const { currChapterIdx, currTopicIdx, currActive } = useCurrentIndices()

  return (
    <div className='' key={currActive?.topic_id}>
      <div className='container-720'>
        <div className='flex flex-col'>
          <div className='py-[--space-x4]'>
            <Controller
              render={({ field }) => (
                <InputField {...field} size='lg' bordered label={`${t('lesson')} ${currChapterIdx + 1}.${currTopicIdx + 1}`} />
              )}
              control={control}
              name={`chapters.${currChapterIdx}.topics.${currTopicIdx}.title`}
            />
          </div>

          <div className='py-[--space-x4]'>
            <div className='flex flex-col gap-[--space-x4]'>
              <h3 className='base-title-1 text-[--foreground-default]'>{t('steps')}</h3>
              <LessonSteps />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
