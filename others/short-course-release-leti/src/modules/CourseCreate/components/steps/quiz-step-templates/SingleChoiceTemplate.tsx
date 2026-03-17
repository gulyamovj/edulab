import { Controller, useFieldArray, useFormContext } from 'react-hook-form'
import {
  ButtonIcon,
  SimpleEditor,
  Button,
  FileUpload,
  SCTabs,
  SCTabsList,
  SCTabsTrigger,
  SCTabsContent,
} from '@/new_components'
import { Plus, X } from 'lucide-react'
import * as RadioGroup from '@radix-ui/react-radio-group'
import { cn } from '@/utils'
import { QuestionType } from '@/modules/CourseCreate/constants/type'
import { useTranslation } from 'react-i18next'

export function SingleChoiceTemplate() {
  const { t } = useTranslation()
  const { control } = useFormContext<QuestionType>()
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'options',
  })

  const canAddMore = fields.length < 5

  return (
    <div className='quiz__template flex flex-col gap-[--space-x6]'>
      <div className='quiz__question flex flex-col gap-[--space-x2]'>
        <h3 className='base-title-3 text-[--foreground-default]'>{t('question')}</h3>
        <Controller
          control={control}
          name='text'
          render={({ field }) => <SimpleEditor {...field} size='lg' editorMinHeight={150} />}
        />
      </div>

      <div className='quiz__answers flex flex-col gap-[--space-x4] rounded-lg bg-[--background-surface-1]'>
        <h3 className='base-title-3 text-[--foreground-default]'>{t('options')}</h3>

        <div className='tabs'>
          <SCTabs defaultValue='OPTIONS' variant='secondary' size='md'>
            <SCTabsList className='w-full'>
              <SCTabsTrigger className='flex-1' value='OPTIONS'>
                {t('answerOptions')}
              </SCTabsTrigger>
              <SCTabsTrigger className='flex-1' value='EXPLANATION'>
                {t('explanationAfterIncorrectAnswer')}
              </SCTabsTrigger>
            </SCTabsList>
            <SCTabsContent className='pt-[--space-x6]' value='OPTIONS'>
              <div className='flex flex-col gap-[--space-x4]'>
                <Controller
                  control={control}
                  name='correct_options'
                  render={({ field: correctOptionsField }) => {
                    return (
                      <RadioGroup.Root
                        className='flex flex-col gap-[--space-x4]'
                        value={`${correctOptionsField.value}`}
                        onValueChange={(val) => {
                          correctOptionsField.onChange(val)
                        }}
                      >
                        {fields?.map((field, index) => {
                          const id = field?.option_id ?? 0

                          return (
                            <div key={index} className='quiz__answer flex items-start gap-[--space-x2]'>
                              <div className='shrink-0'>
                                <RadioGroup.Item
                                  id={`answer-${id}`}
                                  value={`${index}`}
                                  className={cn(
                                    'focus-contrast relative flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border-2 transition-colors',
                                    'data-[state=unchecked]:border-[--border-soft] data-[state=unchecked]:bg-transparent',
                                    'data-[state=unchecked]:hover:border-[--accent-muted] data-[state=unchecked]:hover:bg-transparent',
                                    'data-[state=unchecked]:disabled:border-transparent data-[state=unchecked]:disabled:bg-[--background-disabled]',

                                    'data-[state=checked]:border-transparent data-[state=checked]:bg-[--accent-default]',
                                    'data-[state=checked]:hover:border-transparent data-[state=checked]:hover:bg-[--accent-hover]',
                                    'data-[state=unchecked]:disabled:border-transparent data-[state=unchecked]:disabled:bg-[--background-disabled]',
                                  )}
                                >
                                  <RadioGroup.Indicator
                                    className={cn(
                                      'block h-[8px] w-[8px] rounded-full transition-colors',
                                      'data-[state=unchecked]:bg-transparent',
                                      'data-[state=unchecked]:hover:bg-transparent',
                                      'data-[state=unchecked]:disabled:bg-transparent',
                                      'data-[state=checked]:bg-[--accent-on-accent]',
                                      'data-[state=checked]:hover:bg-[--accent-on-accent]',
                                      'data-[state=checked]:disabled:bg-[--foreground-disabled]',
                                    )}
                                  />
                                </RadioGroup.Item>
                              </div>

                              <div className='flex-1'>
                                <Controller
                                  control={control}
                                  name={`options.${index}.text`}
                                  render={({ field }) => <SimpleEditor {...field} editorMinHeight={120} />}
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
                          )
                        })}
                      </RadioGroup.Root>
                    )
                  }}
                />

                <div className='flex items-center justify-start border-t border-[--border-muted] py-[--space-x4]'>
                  <Button
                    variant='secondary-neutral'
                    size='md'
                    leftContent={<Plus />}
                    onClick={() => append({ text: '', correct: false })}
                    disabled={!canAddMore}
                  >
                    {t('addOption')}
                  </Button>

                  {!canAddMore && (
                    <span className='base-paragraph-2 ml-[--space-x3] text-[--foreground-default]'>
                      {t('maximum5OptionsAllowed')}
                    </span>
                  )}
                </div>
              </div>
            </SCTabsContent>
            <SCTabsContent className='pt-[--space-x6]' value='EXPLANATION'>
              <Controller
                control={control}
                name='explanation_video'
                render={({ field }) => <FileUpload {...field} single />}
              />
            </SCTabsContent>
          </SCTabs>
        </div>
      </div>
    </div>
  )
}
