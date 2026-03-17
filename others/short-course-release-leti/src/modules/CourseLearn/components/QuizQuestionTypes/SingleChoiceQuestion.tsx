import { Target, useSignal } from '@hooks'
import { definitions } from '@schema'
import { Button, RadioField } from '@src/new_components'
import { cn } from '@src/utils'
import { CloseCircle, TickCircle } from 'iconsax-react'
import { AxiosResponse } from 'axios'
import { Controller, useFormContext } from 'react-hook-form'
import { useContext, useState } from 'react'
import { CourseProgressCtx } from '@/layouts/Root/layouts/Authorized/layouts/Learner/layouts/Lesson/pages/LessonLayout'
import { useSyncExternalStoreWithSelector } from 'use-sync-external-store/shim/with-selector'
import { toast } from 'sonner'
import { SignalConsumer } from '@src/components'
import { prop } from 'ramda'
import { useTranslation } from 'react-i18next'

export type FormFields = {
  [key: `MULTIPLE_CHOICE-${number}`]: {
    [key: `option-${number}`]: boolean
  }
  [key: `SINGLE_CHOICE-${number}`]: {
    option?: string | number
  }
}

type Props = {
  question: definitions['QuestionInfoDTO']
  formValuesSignal: Target<FormFields>
  submitAnswers: (
    id: number,
    type: definitions['QuestionSecuredDTO']['type'],
  ) => Promise<AxiosResponse<definitions['QuestionSecuredDTO']>>
  step?: definitions['TopicStepForLearningInfoDTO'] | null
}

export function SingleChoiceQuestion({ question, formValuesSignal, submitAnswers, step }: Props) {
  const { t } = useTranslation()
  const { control } = useFormContext<FormFields>()
  const [isFetching, setFetching] = useState(false)
  const ctx = useContext(CourseProgressCtx)
  const fetchStep = ctx.fetchStep
  const finishStep = ctx.finishStep
  const courseProgressSignal = ctx.courseProgressSignal
  const currentStepSignal = ctx.currentStepSignal

  const questionId = question.id

  const values = useSyncExternalStoreWithSelector(
    formValuesSignal.pureSubscribe,
    formValuesSignal.getValue,
    undefined,
    (selection) => (questionId ? prop(`SINGLE_CHOICE-${questionId}`, selection) : undefined),
  )

  const loadingSignal = useSignal(false)
  const isDisabled = !(values && Object.values(values).find((it) => it))

  const handleSubmit = (type: definitions['QuestionSecuredDTO']['type']) => {
    if (!isFetching && questionId) {
      loadingSignal.value = true

      submitAnswers(questionId, type)
        .then(({ data }) => {
          if (data.status === 'CORRECT') {
            setFetching(true)

            const chapterId = step?.chapter_id
            const stepId = step?.id
            const topicId = step?.topic_id
            const courseId = step?.course_id

            if (finishStep && chapterId && stepId && topicId) {
              finishStep({
                course_id: courseId || 0,
                chapter_id: chapterId,
                step_id: stepId,
                topic_id: topicId,
              })
                .then((res) => {
                  if (courseProgressSignal) {
                    courseProgressSignal((draft) => {
                      if (draft.data) {
                        draft.data.overall_progress = res?.data.current_course_progress
                      }
                    })
                  }

                  if (fetchStep && chapterId && stepId && topicId && courseId) {
                    fetchStep({
                      chapter_id: chapterId,
                      step_id: stepId,
                      topic_id: topicId,
                      course_id: courseId,
                    })
                  }
                })
                .finally(() => {
                  setFetching(false)
                })
            } else {
              setFetching(false)
            }
          } else {
            if (currentStepSignal) {
              currentStepSignal((draft) => {
                const questionIndex = draft.data?.questions.findIndex((item) => item.id === data.id)
                if (draft.data?.questions && typeof questionIndex === 'number' && questionIndex > -1) {
                  draft.data.questions[questionIndex] = data as unknown as (typeof draft.data.questions)[number]
                }
              })
            }
          }
        })
        .catch((error) => {
          toast.error(error?.message || error?.data?.message || 'Error', {
            position: 'top-right',
            richColors: true,
          })
        })
        .finally(() => {
          loadingSignal.value = false
        })
    }
  }

  return (
    <>
      <div className='title'>
        <h2 className='base-title-2 text-[--foreground-default]'>{question.text || ''}</h2>
      </div>
      <div className='flex flex-col gap-[--space-x10]'>
        <div className='variants flex flex-col gap-[--space-x2-5]'>
          <p className='base-headline-2 text-[--foreground-default]'>Select a correct answer</p>

          {question.status === 'CORRECT' ? (
            <p className='base-title-3 flex items-center justify-start gap-[--space-x2] text-[--success-default]'>
              <span className='icon [&_svg]:size-[--size-24]'>
                <TickCircle variant='Bold' />
              </span>
              <span>Right!</span>
            </p>
          ) : null}

          {question.status === 'INCORRECT' ? (
            <p className='base-title-3 flex items-center justify-start gap-[--space-x2] text-[--error-default]'>
              <span className='icon [&_svg]:size-[--size-24]'>
                <CloseCircle variant='Bold' />
              </span>
              <span>Wrong. Let's try again.</span>
            </p>
          ) : null}

          <div
            className={cn(
              'rounded-lg border-2 border-[--border-muted] bg-transparent p-[--space-x4]',
              question.status === 'CORRECT' && 'border-transparent bg-[--success-container-soft]',
              question.status === 'INCORRECT' && 'border-transparent bg-[--error-container-soft]',
            )}
          >
            <div className='flex flex-col items-start gap-[--space-x2-5]'>
              {questionId && (
                <Controller
                  name={`SINGLE_CHOICE-${questionId}.option`}
                  control={control}
                  render={({ field }) => {
                    const value = field.value
                    return (
                      <RadioField
                        {...field}
                        value={value ? `${value}` : undefined}
                        beforeChange={(selected) => {
                          if (!formValuesSignal.getValue()) {
                            formValuesSignal.value = {
                              [`SINGLE_CHOICE-${questionId}`]: {},
                            }
                          }
                          formValuesSignal((draft) => {
                            const option = question.options.find((item) => item.id && `${item.id}` === selected)
                            if (option?.id) {
                              draft[`SINGLE_CHOICE-${questionId}`] = {
                                option: option.id,
                              }
                            }
                          })
                        }}
                        options={question.options
                          .filter((item) => item.id !== undefined)
                          .map((item) => ({ value: item.id!, label: item.text || '' }))}
                      />
                    )
                  }}
                />
              )}
            </div>
          </div>
        </div>
        <div className='buttons flex items-center justify-start gap-[--space-x2]'>
          <SignalConsumer signal={loadingSignal}>
            {({ value: isLoading }) =>
              question.status === 'INCORRECT' ? (
                <Button
                  disabled={isDisabled}
                  onClick={() => handleSubmit(question.type)}
                  loading={isLoading}
                  variant='primary-error'
                  size='lg'
                >
                  {t('tryAgain')}
                </Button>
              ) : question.status === 'CORRECT' || question.status === 'NOT_MARKED' ? (
                <Button
                  variant='primary-accent'
                  disabled={isDisabled}
                  loading={isLoading}
                  onClick={() => handleSubmit(question.type)}
                  size='lg'
                >
                  {t('submit')}
                </Button>
              ) : null
            }
          </SignalConsumer>
        </div>
      </div>
    </>
  )
}
