import {
  Button,
  ButtonIcon,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@new_components'
import { StepComponentProps } from '../../constants/type'
import QuizStepSheet from '../dialogs/QuizStepDialog'
import { useContext } from 'react'
import { CourseCreateCtx } from '@/layouts/Root/layouts/Authorized/layouts/Teacher/layouts/CourseCreate/pages/CreatedCourseLayoutPage'
import { Edit3Icon, EllipsisVertical, Plus } from 'lucide-react'
import { isEmpty } from 'ramda'
import { cn, queryClient, sanitizeHtml } from '@/utils'
import { useCurrentIndices } from '../../hooks'
import { TickCircle } from 'iconsax-react'
import { useSignal } from '@/hooks'
import { SignalConsumer } from '@/components'
import { definitions } from '@/types/schema'
import { useTranslation } from 'react-i18next'
import { questionApi } from '@/modules/Question/api'
import { toast } from 'sonner'
import { courseInfoQuery } from '@/modules/Course/api'
import { StepActionsMenu } from './StepActionsMenu'

export type { CourseCreateFormType } from '../../constants/type'

export function QuizStep({ onRemove, onDuplicate, stepId, stepNumber, stepIdx }: StepComponentProps) {
  const { t } = useTranslation()
  const ctx = useContext(CourseCreateCtx)
  const { currChapterIdx, currTopicIdx } = useCurrentIndices()

  const questionCreateSheetSignal = useSignal<{
    state: boolean
    questionNumber: number | null
    item: definitions['QuestionInfoDTO'] | null
  }>({
    state: false,
    questionNumber: null,
    item: null,
  })

  const courseInfoData = ctx.courseInfoData!
  const questionsData =
    courseInfoData?.chapters?.[currChapterIdx]?.topics?.[currTopicIdx]?.steps?.[stepIdx]?.questions || []

  function deleteQuestion(questionId: string) {
    questionApi('{id}', 'delete', {
      pathParams: { id: questionId },
    })
      .then(async () => {
        await queryClient.invalidateQueries({
          queryKey: courseInfoQuery({ id: `${ctx.id}` }).queryKey,
        })

        toast.success(t('questionDeletedSuccessfully'), {
          position: 'top-right',
          richColors: true,
        })
      })
      .catch((err) => {
        toast.error(err?.message || t('failedToDeleteQuestion'), {
          position: 'top-right',
          richColors: true,
        })
      })
  }

  return (
    <div className='step__wrapper flex flex-col gap-[--space-x6]'>
      <div className='step__header flex items-center justify-between gap-[--space-x4] border-t border-[--border-muted] pt-[--space-x5]'>
        <h3 className='base-title-2 text-[--foreground-default]'>
          {t('step')}&nbsp;{stepNumber}: {t('quiz')}
        </h3>
        <div className='flex items-center'>
          <StepActionsMenu onDuplicate={() => onDuplicate(stepIdx)} onDelete={() => onRemove(stepId)} />
        </div>
      </div>

      <div className='step__content flex flex-col gap-[--space-x6]'>
        <div className='flex w-full flex-col items-start gap-[--space-x5] rounded-lg py-[--space-x4]'>
          <div className='flex w-full flex-col gap-[--space-1]'>
            {isEmpty(questionsData) ? (
              <div className='flex flex-col gap-[--space-x2]'>
                <h3 className='base-title-3 text-[--foreground-default]'>{t('noQuestionsYet')}</h3>
                <p className='base-paragraph-1 text-[--foreground-soft]'>{t('startBuildingYourQuiz')}</p>
              </div>
            ) : (
              questionsData.map((question, idx) => {
                const options = question?.options || []

                return (
                  <div key={question.id} className='flex w-full flex-col gap-[--space-1]'>
                    <div className='flex flex-col gap-[--space-x2] rounded-lg border-2 border-[--border-muted] p-[--space-x4]'>
                      <div className='flex gap-[--space-x2]'>
                        <div className='base-paragraph-2 flex flex-1 gap-[--space-x2] text-[--foreground-default]'>
                          <span>{`${idx + 1}.`}</span>

                          <h2 dangerouslySetInnerHTML={{ __html: sanitizeHtml(question?.text ?? '') }} />
                        </div>

                        <div className='flex gap-2'>
                          <ButtonIcon
                            size='sm'
                            variant='ghost-neutral'
                            icon={<Edit3Icon />}
                            onClick={() => {
                              questionCreateSheetSignal((draft) => {
                                draft.item = question
                                draft.state = true
                                draft.questionNumber = idx + 1
                              })
                            }}
                          />
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <ButtonIcon size='sm' variant='ghost-neutral' icon={<EllipsisVertical />} />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className='min-w-[120px]' side='bottom' align='end'>
                              <DropdownMenuItem
                                onClick={(e) => {
                                  e.stopPropagation()
                                  deleteQuestion(`${question?.id || ''}`)
                                }}
                              >
                                {t('delete')}
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>

                      {isEmpty(options) ? null : (
                        <div className='px-[--space-x4]'>
                          <div className='base-paragraph-2 flex flex-col gap-[--space-1] text-[--foreground-soft]'>
                            {options.map((option) => (
                              <div key={option.id} className='flex items-center gap-[--space-2]'>
                                {option?.correct ? (
                                  <div className='pr-[--space-x2] text-[--success-default]'>
                                    <TickCircle variant='Bold' size={20} />
                                  </div>
                                ) : null}

                                <div
                                  className={cn(!option.correct && 'pl-7')}
                                  dangerouslySetInnerHTML={{ __html: sanitizeHtml(option?.text || '') }}
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })
            )}
          </div>

          <SignalConsumer signal={questionCreateSheetSignal}>
            {({ value: { state, questionNumber } }) => {
              return (
                <Sheet open={state}>
                  <SheetTrigger
                    asChild
                    onClick={() =>
                      questionCreateSheetSignal((draft) => {
                        draft.state = true
                        draft.item = null
                        draft.questionNumber = null
                      })
                    }
                  >
                    <Button variant='primary-accent' size='md' leftContent={<Plus />}>
                      {t('addQuestion')}
                    </Button>
                  </SheetTrigger>
                  <SheetContent className='h-full max-w-[660px] pb-20'>
                    <SheetHeader
                      onClick={() =>
                        questionCreateSheetSignal((draft) => {
                          draft.state = false
                          draft.item = null
                          draft.questionNumber = null
                        })
                      }
                    >
                      <SheetTitle>{`${t('question')} #${questionNumber || questionsData.length + 1}`}</SheetTitle>
                    </SheetHeader>

                    <QuizStepSheet
                      stepIdx={stepIdx}
                      stepId={stepId}
                      signal={questionCreateSheetSignal}
                      questionLength={questionsData?.length}
                    />
                  </SheetContent>
                </Sheet>
              )
            }}
          </SignalConsumer>
        </div>

        {/* {question?.type?.value === 'SINGLE_CHOICE' && <SingleChoiceTemplate stepIdx={stepIdx} stepId={stepId} />} */}
        {/* {quizType?.value === 'MULTIPLE_CHOICE' && <MultipleChoiceTemplate stepIdx={stepIdx} />}
        {quizType?.value === 'TRUE_FALSE' && <TrueFalseTemplate stepIdx={stepIdx} />} */}
      </div>
    </div>
  )
}
