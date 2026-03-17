/* eslint-disable @typescript-eslint/no-explicit-any */
import { definitions } from '@schema'
import { useForm, Controller } from 'react-hook-form'
import { courseLearnApi } from '../api'
import { useContext, useEffect, useState } from 'react'
import { Button, Collapsible, CollapsibleContent, CollapsibleTrigger } from '@new_components'
import { useTranslation } from 'react-i18next'
import * as RadioGroup from '@radix-ui/react-radio-group'
import { cn } from '@/utils'
import { VideoPlay, ArrowRotateRight } from 'iconsax-react'
import { CourseProgressCtx } from '@/layouts/Root/layouts/Authorized/layouts/Learner/layouts/Lesson/pages/LessonLayout'
import { toast } from 'sonner'

type QuizFormData = {
  answers: Record<number, string>
  [key: string]: any
}

export type FormFields = QuizFormData

type QuizResult = {
  passed: boolean
  incorrectAnswersCount: number
  results: Record<
    number,
    {
      is_correct: boolean
      explanation_video_url?: string
    }
  >
}

export function QuizStep({ step }: { step?: definitions['TopicStepForLearningInfoDTO'] | null }) {
  const { t } = useTranslation()
  const [results, setResults] = useState<QuizResult | null>(null)
  const [openQuestionId, setOpenQuestionId] = useState<number | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const ctx = useContext(CourseProgressCtx)
  const fetchStep = ctx.fetchStep
  const finishStep = ctx.finishStep
  const courseProgressSignal = ctx.courseProgressSignal

  const { control, handleSubmit, watch, reset } = useForm<QuizFormData>({
    defaultValues: {
      answers: {},
    },
  })

  // Load saved answers from step data
  useEffect(() => {
    if (step?.answers) {
      const savedAnswers: Record<number, string> = {}
      const questionResults: Record<number, { is_correct: boolean; explanation_video_url?: string }> = {}

      step.questions_answers.forEach((question) => {
        if (question.id && question.type?.value === 'SINGLE_CHOICE') {
          const fieldParent = `SINGLE_CHOICE-${question.id}`
          const stepAnswers = step.answers as Record<string, { option?: string | number }>
          const answer = stepAnswers?.[fieldParent]?.option

          if (answer !== undefined && answer !== null) {
            savedAnswers[question.id] = String(answer) || `${step.questions_answers[0]?.id || ''}`
            questionResults[question.id] = {
              is_correct: question?.status === 'CORRECT',
              explanation_video_url: question?.explanation_video?.url,
            }
          }
        }
      })

      reset({ answers: savedAnswers })

      setResults({
        passed: step?.status === 'COMPLETED',
        results: questionResults,
        incorrectAnswersCount: Object.values(questionResults).filter((q) => !q.is_correct).length,
      })
    }
  }, [step?.id, step?.answers, step?.questions, reset])

  const questions = step?.questions || []
  const answers = watch('answers')
  const allAnswered = questions.every((q) => q.id && answers?.[q.id])

  const onSubmit = async (data: QuizFormData) => {
    // Early return if step data is missing
    if (!step?.id) return

    setIsSubmitting(true)

    try {
      // Build answers array for single request
      const submittedAnswers = questions
        .filter((q) => q.id && q.type?.value === 'SINGLE_CHOICE' && data.answers[q.id!])
        .map((question) => ({
          question_id: question.id!,
          selected_option_ids: [Number(data.answers[question.id!])],
        }))

      // Submit all answers in a single request
      const response = await courseLearnApi('submit', 'post', {
        data: {
          answers: submittedAnswers,
          step_id: step.id,
        },
      })

      // Process results from response
      const questionResults: Record<number, { is_correct: boolean; explanation_video_url?: string }> = {}
      let allCorrect = true

      const responseResults = response.data
      if (Array.isArray(responseResults)) {
        responseResults.forEach((result) => {
          const isCorrect = result.status === 'CORRECT'
          questionResults[result.id!] = {
            is_correct: isCorrect,
            explanation_video_url: result.explanation_video?.url,
          }
          if (!isCorrect) allCorrect = false
        })
      }

      // Update results state
      setResults({
        passed: allCorrect,
        results: questionResults,
        incorrectAnswersCount: Object.values(questionResults).filter((q) => !q.is_correct).length,
      })

      // If all correct, finish the step and update progress
      if (allCorrect) {
        await handleStepCompletion()
      }
    } catch (error) {
      const err = error as { message?: string; data?: { message?: string } }
      toast.error(err?.message || err?.data?.message || 'Error submitting quiz', {
        position: 'top-right',
        richColors: true,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleStepCompletion = async () => {
    const { chapter_id: chapterId, id: stepId, topic_id: topicId, course_id: courseId } = step || {}

    if (!finishStep || !chapterId || !stepId || !topicId) return

    try {
      const res = await finishStep({
        course_id: courseId || 0,
        chapter_id: chapterId,
        step_id: stepId,
        topic_id: topicId,
      })

      // Update overall progress
      if (courseProgressSignal && res?.data?.current_course_progress !== undefined) {
        courseProgressSignal((draft) => {
          if (draft.data) {
            draft.data.overall_progress = res.data.current_course_progress
          }
        })
      }

      // Refetch step data
      if (fetchStep && courseId) {
        await fetchStep({
          chapter_id: chapterId,
          step_id: stepId,
          topic_id: topicId,
          course_id: courseId,
        })
      }
    } catch (error) {
      toast.error('Failed to update progress', {
        position: 'top-right',
        richColors: true,
      })
    }
  }

  const onRetake = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setResults(null)
    reset({ answers: {} })
  }

  return (
    <div className='container-720 py-10'>
      <div className='flex flex-col gap-[--space-x5] py-[--space-x4]'>
        {results &&
          (results?.passed ? (
            <div className='alert__block flex w-full flex-col items-center justify-center rounded-lg border-2 border-transparent bg-[--success-container-default] p-[--space-x4]'>
              <div className='flex flex-col items-center justify-center gap-[--space-x1-5] text-center'>
                <h2 className='base-title-2 text-[--foreground-default]'>{t('congratulations')} 🎉</h2>
                <p className='base-text text-[--foreground-soft]'>
                  {t('youveSuccessfullyCompletedTheQuiz', {
                    answersCount: `${questions.length - results?.incorrectAnswersCount}/${questions.length}`,
                  })}
                </p>
              </div>
            </div>
          ) : (
            <div className='alert__block flex w-full flex-col items-center justify-center rounded-lg border-2 border-transparent bg-[--error-container-default] p-[--space-x4]'>
              <div className='flex flex-col items-center justify-center gap-[--space-x1-5] text-center'>
                <h2 className='base-title-2 text-[--foreground-default]'>{t('tryAgainEmoji')} 💪</h2>
                <p className='base-text text-[--foreground-soft]'>
                  {t('youDidntPassTheQuizThisTime', {
                    answersCount: `${questions.length - results?.incorrectAnswersCount}/${questions.length}`,
                  })}
                </p>
              </div>
            </div>
          ))}

        <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-[--space-x5]'>
          <div className='quiz-list flex flex-col gap-[--space-x2-5]'>
            {questions.map((question) => {
              if (!question.id || question.type?.value !== 'SINGLE_CHOICE') return null

              const isSubmitted = !!results
              const isCorrect = results?.results?.[question.id]?.is_correct ?? false

              return (
                <div
                  key={question.id}
                  className='quiz-list-item flex flex-col gap-[--space-x4] rounded-lg border-2 border-[--border-muted] p-[--space-x4]'
                >
                  <h2
                    className='question base-title-2 text-[--foreground-default]'
                    dangerouslySetInnerHTML={{ __html: question.text || '' }}
                  ></h2>

                  <div className='answers__block flex flex-col gap-[--space-x3]'>
                    <h3 className='base-headline-2 text-[--foreground-default]'>{t('selectTheCorrectAnswer')}</h3>

                    <Controller
                      name={`answers.${question.id}` as any}
                      control={control}
                      render={({ field }) => (
                        <RadioGroup.Root
                          className='flex flex-col gap-[--space-0-5]'
                          value={field.value ?? ''}
                          onValueChange={(value) => {
                            if (!isSubmitted) field.onChange(value)
                          }}
                          disabled={isSubmitted}
                        >
                          {question.options
                            ?.filter((opt) => opt.id !== undefined)
                            .map((opt) => {
                              const isChecked = field.value === String(opt.id)

                              return (
                                <label
                                  key={opt.id}
                                  className={cn(
                                    'group flex items-center gap-[--space-x2]',
                                    'rounded-lg border border-[--border-muted] p-[--space-x3] transition-colors ',
                                    !isSubmitted && 'cursor-pointer hover:bg-[--neutral-container-default]',
                                    isSubmitted && 'cursor-default',
                                    isSubmitted &&
                                      isChecked &&
                                      (isCorrect
                                        ? 'border-transparent bg-[--success-container-default] hover:bg-[--success-container-default]'
                                        : 'border-transparent bg-[--error-container-default] hover:bg-[--error-container-default]'),
                                  )}
                                >
                                  <RadioGroup.Item
                                    id={`option-${question.id}-${opt.id}`}
                                    value={String(opt.id)}
                                    className={cn(
                                      'focus-contrast relative flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border-2 transition-colors',
                                      'data-[state=unchecked]:border-[--border-soft] data-[state=unchecked]:bg-transparent',
                                      !isSubmitted &&
                                        'data-[state=unchecked]:group-hover:border-[--accent-muted] data-[state=unchecked]:group-hover:bg-transparent',
                                      'data-[state=checked]:border-transparent data-[state=checked]:bg-[--accent-default]',
                                      isSubmitted &&
                                        isChecked &&
                                        (isCorrect
                                          ? 'data-[state=checked]:bg-[--success-default]'
                                          : 'data-[state=checked]:bg-[--error-default]'),
                                    )}
                                  >
                                    <RadioGroup.Indicator className='block aspect-square h-[8px] w-[8px] rounded-full bg-[--accent-on-accent]' />
                                  </RadioGroup.Item>

                                  <span
                                    className='base-text text-[--foreground-default]'
                                    dangerouslySetInnerHTML={{ __html: opt.text || '' }}
                                  ></span>
                                </label>
                              )
                            })}
                        </RadioGroup.Root>
                      )}
                    />
                  </div>

                  {isSubmitted && question?.explanation_video?.url && (
                    <div className='explanation__block'>
                      <Collapsible
                        open={openQuestionId === question.id}
                        onOpenChange={(isOpen) => setOpenQuestionId(question?.id && isOpen ? question.id : null)}
                      >
                        <CollapsibleTrigger asChild>
                          <Button
                            variant='secondary-neutral'
                            className='rounded-full'
                            size='lg'
                            leftContent={<VideoPlay />}
                            block
                          >
                            {openQuestionId === question.id ? t('hideExplanation') : t('showExplanation')}
                          </Button>
                        </CollapsibleTrigger>

                        <CollapsibleContent>
                          <div className='aspect-video w-full overflow-hidden rounded-lg'>
                            <video className='h-full w-full' src={question?.explanation_video.url} controls />
                          </div>
                        </CollapsibleContent>
                      </Collapsible>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <div className='btn-group flex flex-wrap items-center gap-[--space-x2]'>
            {!results && (
              <Button
                type='submit'
                onClick={handleSubmit(onSubmit)}
                variant='primary-accent'
                size='lg'
                disabled={!allAnswered}
                loading={isSubmitting}
              >
                {t('submitQuiz')}
              </Button>
            )}

            {results && (
              <>
                <Button variant='primary-error' leftContent={<ArrowRotateRight />} size='lg' onClick={onRetake}>
                  {t('retakeQuiz')}
                </Button>
              </>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
