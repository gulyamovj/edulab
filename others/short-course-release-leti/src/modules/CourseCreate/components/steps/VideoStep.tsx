import { FileUpload, InputField } from '@new_components'
import { Controller, useFormContext } from 'react-hook-form'
import { CourseCreateFormType, StepComponentProps } from '../../constants/type'
import { useCurrentIndices } from '../../hooks'
import { useTranslation } from 'react-i18next'
import { StepActionsMenu } from './StepActionsMenu'

export function VideoStep({ onRemove, onDuplicate, stepId, stepNumber, stepIdx }: StepComponentProps) {
  const { t } = useTranslation()
  const { control } = useFormContext<CourseCreateFormType>()
  const { currChapterIdx, currTopicIdx } = useCurrentIndices()

  // const currChapterSignal = ctx.currChapterSignal!

  return (
    // <SignalConsumer signal={currChapterSignal}>
    //   {({ value: { currChapterIdx, currTopicIdx } }) => {
    //     return (
    <div className='step__wrapper flex flex-col gap-[--space-x6]'>
      <div className='step__header flex items-center justify-between gap-[--space-x4] border-t border-[--border-muted] pt-[--space-x5]'>
        <h3 className='base-title-2 text-[--foreground-default]'>{t('step')}&nbsp;{stepNumber}: {t('video')}</h3>
        <div className='flex items-center'>
          <StepActionsMenu onDuplicate={() => onDuplicate(stepIdx)} onDelete={() => onRemove(stepId)} />
        </div>
      </div>

      <div className='step__content flex flex-col gap-[--space-x6]'>
        <Controller
          control={control}
          name={`chapters.${currChapterIdx}.topics.${currTopicIdx}.steps.${stepIdx}.title`}
          render={({ field }) => <InputField {...field} size='lg' bordered label={t('addTitle')} placeholder={t('addTitle')} />}
        />
        <Controller
          control={control}
          name={`chapters.${currChapterIdx}.topics.${currTopicIdx}.steps.${stepIdx}.video_file`}
          render={({ field }) => {
            return <FileUpload {...field} single label={t('uploadVideo')} size='lg' timeout={150000} />
          }}
        />
      </div>
    </div>
    //     )
    //   }}
    // </SignalConsumer>
  )
}

