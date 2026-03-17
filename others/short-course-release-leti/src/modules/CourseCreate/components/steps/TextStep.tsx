import { Controller, useFormContext } from 'react-hook-form'
import { SimpleEditor } from '@/new_components/core/TipTap'
import { CourseCreateFormType, StepComponentProps } from '../../constants/type'
import { useCurrentIndices } from '../../hooks'
import { useTranslation } from 'react-i18next'
import { StepActionsMenu } from './StepActionsMenu'

export function TextStep({ onRemove, onDuplicate, stepId, stepIdx, stepNumber }: StepComponentProps) {
  const { t } = useTranslation()
  const { control } = useFormContext<CourseCreateFormType>()
  const { currChapterIdx, currTopicIdx } = useCurrentIndices()

  return (
    // <SignalConsumer signal={currChapterSignal}>
    //   {({ value: { currChapterIdx, currTopicIdx } }) => {
    //     return (
    <div className='step__wrapper flex flex-col gap-[--space-x6]'>
      <div className='step__header flex items-center justify-between gap-[--space-x4] border-t border-[--border-muted] pt-[--space-x5]'>
        <h3 className='base-title-2 text-[--foreground-default]'>{t('step')}&nbsp;{stepNumber}: {t('text')}</h3>
        <div className='flex items-center'>
          <StepActionsMenu onDuplicate={() => onDuplicate(stepIdx)} onDelete={() => onRemove(stepId)} />
        </div>
      </div>
      <div className='step__content flex flex-col gap-[--space-x6]'>
        <Controller
          control={control}
          name={`chapters.${currChapterIdx}.topics.${currTopicIdx}.steps.${stepIdx}.text`}
          render={({ field }) => {
            return <SimpleEditor {...field} size='lg' label={t('text')} editorMinHeight={320} />
          }}
        />
      </div>
    </div>
    //     )
    //   }}
    // </SignalConsumer>
  )
}

