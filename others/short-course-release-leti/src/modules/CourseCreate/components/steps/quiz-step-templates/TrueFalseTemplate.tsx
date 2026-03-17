import { RadioField, SimpleEditor } from '@/new_components'
import { Controller, useFormContext } from 'react-hook-form'
import { CourseCreateFormType } from '../QuizStep'
import { useTranslation } from 'react-i18next'

export function TrueFalseTemplate() {
  const { t } = useTranslation()
  const { control } = useFormContext<CourseCreateFormType>()

  const options = [
    { label: t('true'), value: 'TRUE' },
    { label: t('false'), value: 'FALSE' },
  ]

  return (
    <div className='quiz__template flex flex-col gap-[--space-x6]'>
      <div className='quiz__question'>
        <Controller
          control={control}
          name='quiz_question'
          render={({ field }) => <SimpleEditor {...field} size='lg' label={t('question')} editorMinHeight={160} />}
        />
      </div>

      <div className='quiz__answers flex flex-col gap-[--space-x4] rounded-lg border-2 border-[--border-muted] bg-[--background-surface-1] p-[--space-x4]'>
        <h3 className='base-title-3 text-[--foreground-default]'>{t('answerOptions')}</h3>
        <div className='border-t border-[--border-muted] py-[--space-x4]'>
          <Controller
            name='quiz_answers.0.answer_text'
            control={control}
            render={({ field }) => (
              <RadioField
                {...field}
                options={options}
                size='md'
                variant='primary'
                direction='horizontal'
                value={field.value}
              />
            )}
          />
        </div>
      </div>
    </div>
  )
}
