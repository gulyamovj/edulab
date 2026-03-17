import { RadioField, SimpleEditor } from '@/new_components'
import { Controller, useFormContext } from 'react-hook-form'
import { QuizStepFormFields } from '../QuizStep'

const options = [
  { label: 'True', value: 'TRUE' },
  { label: 'False', value: 'FALSE' },
]

export function TrueFalseTemplate() {
  const { control } = useFormContext<QuizStepFormFields>()
  return (
    <div className='quiz__template flex flex-col gap-[--space-x6]'>
      <div className='quiz__question'>
        <Controller
          control={control}
          name='quiz_question'
          render={({ field }) => <SimpleEditor {...field} size='lg' label='Question' editorMinHeight={160} />}
        />
      </div>

      <div className='quiz__answers flex flex-col gap-[--space-x4] rounded-lg border-2 border-[--border-muted] bg-[--background-surface-1] p-[--space-x4]'>
        <h3 className='base-title-3 text-[--foreground-default]'>Answers</h3>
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
