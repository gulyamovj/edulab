import { Button, SingleSelectField } from '@new_components'
import { useContext, useEffect } from 'react'
import { CourseCreateCtx } from '@/layouts/Root/layouts/Authorized/layouts/Teacher/layouts/CourseCreate/pages/CreatedCourseLayoutPage'
import { Controller, FormProvider, useForm } from 'react-hook-form'
import { QuestionType } from '../../constants/type'
import { Option } from '@/new_components/core/SelectField/SelectField'
import { SingleChoiceTemplate } from '../steps/quiz-step-templates'
import { Target } from '@/hooks'
import { definitions } from '@/types/schema'
import { questionApi } from '@/modules/Question/api'
import { queryClient } from '@/utils'
import { courseInfoQuery } from '@/modules/Course/api'
import { toast } from 'sonner'
import { useSyncExternalStore } from 'use-sync-external-store/shim'
import { isEmpty } from 'ramda'
import { useTranslation } from 'react-i18next'

type Props = {
  signal: Target<{ state: boolean; questionNumber: number | null; item: definitions['QuestionInfoDTO'] | null }>
  stepIdx: number
  stepId: number
  questionLength?: number
}

export default function QuizStepSheet({ stepId, signal, questionLength }: Props) {
  const { t } = useTranslation()
  const { state, item } = useSyncExternalStore(signal.pureSubscribe, signal.getValue)
  const { id: courseId } = useContext(CourseCreateCtx)

  const quizTypeOptions: Option[] = [
    { label: t('singleChoice'), value: 'SINGLE_CHOICE' },
    // { label: t('multipleChoice'), value: 'MULTIPLE_CHOICE' },
    // { label: t('trueFalse'), value: 'TRUE_FALSE' },
  ]

  const formMethods = useForm<QuestionType>({
    defaultValues: {
      type: null,
      text: '',
      options: [
        {
          text: '',
          correct: false,
        },
        {
          text: '',
          correct: false,
        },
      ],
      correct_options: '',
      difficulty: 'EASY',
      explanation_video: [],
    },
  })
  const { control, watch, handleSubmit, reset } = formMethods

  const questionType = watch('type')

  useEffect(() => {
    if (item) {
      const correctOpt = item?.options?.findIndex((item) => item.correct) ?? -1

      reset({
        ...item,
        priority: item?.priority,
        correct_options: `${correctOpt}`,
        difficulty: 'EASY',
        explanation_video: item?.explanation_video ? [item.explanation_video] : undefined,
        options: item?.options || [],
        question_id: item?.id,
        step_id: stepId,
        text: item?.text || '',
        type: item?.type || null,
      })
    }
  }, [state, item])

  function onSubmit(data: QuestionType) {
    const questionType = data?.type?.value || ''
    const questionOptions = data?.options || []

    // console.log('data', data)
    if (!questionType) {
      toast.error(t('pleaseSelectTypeOfQuiz'), {
        position: 'top-right',
        richColors: true,
      })
      return
    }

    if (!data?.text) {
      toast.error(t('pleaseEnterQuestionText'), {
        position: 'top-right',
        richColors: true,
      })
      return
    }

    if (isEmpty(data?.correct_options)) {
      toast.error(t('pleaseSelectOnly1CorrectOption'), {
        position: 'top-right',
        richColors: true,
      })
      return
    }

    questionApi('', 'post', {
      data: {
        priority: data?.priority ?? (questionLength ?? 0) + 1,
        difficulty: 'EASY',
        explanation_video: data?.explanation_video?.[0]?.src || undefined,
        id: data?.question_id,
        options: questionOptions.map((option, idx) => ({
          correct:
            questionType === 'SINGLE_CHOICE'
              ? idx === +data?.correct_options?.[0]
              : data?.correct_options?.includes(`${idx}`),
          id: option?.option_id,
          priority: idx + 1,
          text: option?.text || '',
        })),
        step_id: stepId,
        text: data?.text || '',
        type: questionType,
      },
    }).then(async () => {
      await queryClient.invalidateQueries({
        queryKey: courseInfoQuery({ id: `${courseId}` }).queryKey,
      })
      toast.success(t('questionCreatedSuccessfully'), {
        position: 'top-right',
        richColors: true,
      })
      signal((draft) => {
        draft.state = false
        draft.item = null
        draft.questionNumber = null
      })
    })
  }

  return (
    <FormProvider {...formMethods}>
      <div className='flex h-full flex-col gap-[--space-x6] p-[--space-x4]'>
        <div className='flex flex-col gap-6 overflow-auto'>
          <div className='flex flex-col gap-[--space-x4]'>
            <div className='flex flex-col gap-[--space-x4]'>
              <Controller
                name='type'
                control={control}
                render={({ field }) => (
                  <SingleSelectField
                    {...field}
                    label={t('typeOfQuiz')}
                    size='lg'
                    placeholder={t('selectType')}
                    options={quizTypeOptions}
                    onChange={(option) => {
                      field.onChange(option)
                    }}
                  />
                )}
              />
            </div>

            {questionType?.value === 'SINGLE_CHOICE' && <SingleChoiceTemplate />}
            {/* {quizType?.value === 'MULTIPLE_CHOICE' && <MultipleChoiceTemplate stepIdx={stepIdx} />} */}
            {/* {quizType?.value === 'TRUE_FALSE' && <TrueFalseTemplate stepIdx={stepIdx} />} */}
          </div>
        </div>

        <Button size='lg' variant='primary-accent' className='shrink-0' onClick={handleSubmit(onSubmit)}>
          {t('saveQuestion')}
        </Button>
      </div>
    </FormProvider>
  )
}
