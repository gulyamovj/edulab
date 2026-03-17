import { Button, SingleSelectField } from '@new_components'
import { StepComponentProps } from '../types'
import { Controller, FormProvider, useForm } from 'react-hook-form'
import { useState } from 'react'
import { SingleChoiceTemplate, MultipleChoiceTemplate, TrueFalseTemplate } from './quiz-step-templates'

export type QuizStepFormFields = {
  quiz_type: {
    label: string
    value: string
  } | null
  quiz_question?: string
  quiz_answers?: {
    answer_text: string
    is_correct: boolean
  }[]
}

const quizTypeOptions: { label: string; value: string }[] = [
  { label: 'Single choice', value: 'SINGLE_CHOICE' },
  { label: 'Multiple choice', value: 'MULTIPLE_CHOICE' },
  { label: 'True/False', value: 'TRUE_FALSE' },
]

export function QuizStep({ onRemove, stepId, stepNumber }: StepComponentProps) {
  const formMethods = useForm<QuizStepFormFields>({
    defaultValues: {
      quiz_type: null,
    },
  })

  const { control, handleSubmit } = formMethods
  const [selectedQuizType, setSelectedQuizType] = useState<string | null>(null)

  const onSubmit = (data: QuizStepFormFields) => {
    console.log('👉 Сохраняем данные формы:', data)
  }

  return (
    <FormProvider {...formMethods}>
      <div className='step__wrapper flex flex-col gap-[--space-x6]'>
        <div className='step__header flex items-center justify-between gap-[--space-x4] border-t border-[--border-muted] pt-[--space-x5]'>
          <h3 className='base-title-2 text-[--foreground-default]'>Step&nbsp;{stepNumber}: Quiz</h3>
          <div className='flex items-center'>
            <Button variant='outline-error' onClick={() => onRemove(stepId)}>
              Delete step
            </Button>
          </div>
        </div>
        <div className='step__content flex flex-col gap-[--space-x6]'>
          <div className='w-full max-w-[20rem]'>
            <Controller
              name='quiz_type'
              control={control}
              render={({ field }) => (
                <SingleSelectField
                  {...field}
                  label='Type of quiz'
                  size='lg'
                  placeholder='Select type'
                  options={quizTypeOptions}
                  onChange={(option) => {
                    field.onChange(option)
                    setSelectedQuizType(String(option?.value) ?? null)
                  }}
                />
              )}
            />
          </div>

          {selectedQuizType === 'SINGLE_CHOICE' && <SingleChoiceTemplate />}
          {selectedQuizType === 'MULTIPLE_CHOICE' && <MultipleChoiceTemplate />}
          {selectedQuizType === 'TRUE_FALSE' && <TrueFalseTemplate />}
        </div>

        <div>
          <Button variant='secondary-accent' onClick={handleSubmit(onSubmit)} size='lg'>
            Submit
          </Button>
        </div>
      </div>
    </FormProvider>
  )
}
