import { Controller, useFieldArray, useFormContext } from 'react-hook-form'
import { CourseCreateFormType } from '../QuizStep'
import { ButtonIcon, SimpleEditor, Button } from '@/new_components'
import { Check, Plus, X } from 'lucide-react'
import { useEffect } from 'react'
import * as Checkbox from '@radix-ui/react-checkbox'
import { cn } from '@/utils'

export function MultipleChoiceTemplate() {
  const { control } = useFormContext<CourseCreateFormType>()
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'quiz_answers',
  })

  useEffect(() => {
    if (fields.length === 0) {
      append({ answer_text: '', is_correct: false })
    }
  }, [fields, append])

  const canAddMore = fields.length < 5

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

        <div className='flex flex-col gap-[--space-x4]'>
          {fields.map((field, index) => (
            <div key={field.id} className='quiz__answer flex items-start gap-[--space-x2]'>
              <div className='shrink-0'>
                <Controller
                  control={control}
                  name={`quiz_answers.${index}.is_correct`}
                  render={({ field }) => (
                    <Checkbox.Root
                      checked={field.value}
                      onCheckedChange={(checked) => field.onChange(checked)}
                      className={cn(
                        'focus-contrast relative flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded border-2 transition-colors',
                        'data-[state=unchecked]:border-[--border-soft] data-[state=unchecked]:bg-transparent',
                        'data-[state=unchecked]:hover:border-[--accent-muted] data-[state=unchecked]:hover:bg-transparent',
                        'data-[state=unchecked]:disabled:border-transparent data-[state=unchecked]:disabled:bg-[--background-disabled]',

                        'data-[state=checked]:border-transparent data-[state=checked]:bg-[--accent-default]',
                        'data-[state=checked]:hover:border-transparent data-[state=checked]:hover:bg-[--accent-hover]',
                        'data-[state=unchecked]:disabled:border-transparent data-[state=unchecked]:disabled:bg-[--background-disabled]',
                      )}
                    >
                      <Checkbox.Indicator
                        className={cn(
                          'block transition-colors',
                          'data-[state=unchecked]:text-transparent',
                          'data-[state=unchecked]:hover:text-transparent',
                          'data-[state=unchecked]:disabled:text-transparent',
                          'data-[state=checked]:text-[--accent-on-accent]',
                          'data-[state=checked]:hover:text-[--accent-on-accent]',
                          'data-[state=checked]:disabled:text-[--foreground-disabled]',
                          'data-[state=indeterminate]:text-[--accent-on-accent]',
                          'data-[state=indeterminate]:hover:text-[--accent-on-accent]',
                          'data-[state=indeterminate]:disabled:text-[--foreground-disabled]',
                        )}
                      >
                        <Check size={14} strokeWidth={3} />
                      </Checkbox.Indicator>
                    </Checkbox.Root>
                  )}
                />
              </div>

              <div className='flex-1'>
                <Controller
                  control={control}
                  name={`quiz_answers.${index}.answer_text`}
                  render={({ field }) => <SimpleEditor {...field} editorMinHeight={140} />}
                />
              </div>

              <div className='ml-[--space-x2] shrink-0'>
                <ButtonIcon
                  variant='secondary-neutral'
                  icon={<X />}
                  size='sm'
                  onClick={() => remove(index)}
                  disabled={fields.length <= 1}
                />
              </div>
            </div>
          ))}
        </div>

        <div className='flex items-center justify-start border-t border-[--border-muted] py-[--space-x4]'>
          <Button
            variant='secondary-neutral'
            size='md'
            leftContent={<Plus />}
            onClick={() => append({ answer_text: '', is_correct: false })}
            disabled={!canAddMore}
          >
            Add option
          </Button>

          {!canAddMore && (
            <span className='base-paragraph-2 ml-[--space-x3] text-[--foreground-default]'>
              Maximum 5 options allowed
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
