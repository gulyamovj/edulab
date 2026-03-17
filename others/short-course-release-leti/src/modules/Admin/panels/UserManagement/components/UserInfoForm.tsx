import {
  AvatarUpload,
  Button,
  RadioField,
  InputField,
  InputMaskField,
  SingleSelectField,
  DatePicker,
} from '@new_components'
import { useTranslation } from 'react-i18next'
import { Controller, useFormContext } from 'react-hook-form'
import { SignalConsumerWithSelector } from '@src/components'
import { Target } from '@hooks'
import { FormFields, OptionsData } from './UserInfoSheet'
import { definitions } from '@schema'
import { useEffect } from 'react'
import * as Checkbox from '@radix-ui/react-checkbox'
import { cn } from '@/utils'
import { Check } from 'lucide-react'
import { DateRange } from 'react-day-picker'

type Props = {
  userId?: number
  optionsSignal: Target<OptionsData>
  onSubmit: (data: FormFields) => void
  submitLoading: Target<boolean>
  sheetSignal: Target<{ state: boolean; item?: definitions['UserShortInfoDTO'] | null }>
}

export default function UserInfoForm({ userId, optionsSignal, onSubmit, sheetSignal }: Props) {
  const { t } = useTranslation()
  const { control, handleSubmit, setValue, watch } = useFormContext<FormFields>()

  const role = watch('roles')
  const enrollToCourse = watch('enroll_to_course')

  const isStudent = role?.value === '4'

  useEffect(() => {
    if (!isStudent) {
      setValue('enroll_to_course', false)
      setValue('course', null)
      setValue('start_end_date', null)
    }
  }, [isStudent, setValue])

  useEffect(() => {
    if (!enrollToCourse) {
      setValue('course', null)
      setValue('start_end_date', null)
    }
  }, [enrollToCourse, setValue])

  return (
    <div className='flex h-[calc(100vh-49px)] flex-grow flex-col gap-[--space-x6] p-[--space-x4]'>
      <div className='flex grow flex-col gap-[--space-x6]'>
        <Controller
          control={control}
          name='profile_pic'
          render={({ field }) => (
            <AvatarUpload file={field.value} onChange={(value) => field.onChange(value ? value[0] : null)} />
          )}
        />

        {/* {userId ? (
          <div className='flex flex-col gap-[--space-x1-5]'>
            <Button className='[&_svg]:!size-[--size-20]' variant='outline-neutral' leftContent={<Chart2 />}>
              {t('learnerOverview')}
            </Button>
          </div>
        ) : null} */}

        <div>
          <div className='grid grid-cols-2 gap-[--space-x4]'>
            <div className='col-span-1'>
              <Controller
                control={control}
                name='lastname'
                render={({ field }) => <InputField size='lg' bordered label={t('lastName')} {...field} />}
              />
            </div>

            <div className='col-span-1'>
              <Controller
                control={control}
                name='firstname'
                render={({ field }) => <InputField size='lg' bordered label={t('firstName')} {...field} />}
              />
            </div>

            {/*<div className='col-span-full'>
              <Controller
                control={control}
                name='email'
                render={({ field }) => <InputField size='lg' bordered label={t('email')} {...field} />}
              />
            </div>*/}

            <div className='col-span-full'>
              <Controller
                control={control}
                name='phone'
                render={({ field }) => (
                  <InputMaskField
                    {...field}
                    size='lg'
                    label={t('phoneNumber')}
                    // eslint-disable-next-line no-nonoctal-decimal-escape
                    mask='+\9\9\8\ 99 999 99 99'
                    bordered
                    placeholder='+998 12 345 67 89'
                  />
                )}
              />
            </div>

            <div className='col-span-full'>
              <SignalConsumerWithSelector signal={optionsSignal} selector={(selection) => selection.roles}>
                {({ value: { options } }) => (
                  <Controller
                    name='roles'
                    control={control}
                    render={({ field }) => (
                      <SingleSelectField
                        {...field}
                        size='lg'
                        placeholder='Role'
                        options={options}
                        onChange={(option) => {
                          field.onChange(option)
                        }}
                      />
                    )}
                  />
                )}
              </SignalConsumerWithSelector>
            </div>

            {!userId && isStudent && (
              <div className='col-span-full'>
                <Controller
                  control={control}
                  name='enroll_to_course'
                  render={({ field }) => (
                    <label className='flex cursor-pointer items-center justify-start gap-[--space-x2]'>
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
                      <span className='base-text text-[--foreground-default]'>{t('enrollToCourse')}</span>
                    </label>
                  )}
                />
              </div>
            )}

            {!userId && isStudent && enrollToCourse && (
              <div className='col-span-full flex flex-col gap-[--space-x3]'>
                <SignalConsumerWithSelector signal={optionsSignal} selector={(selection) => selection.courses}>
                  {({ value: { options } }) => (
                    <Controller
                      name='course'
                      control={control}
                      render={({ field }) => (
                        <SingleSelectField
                          {...field}
                          size='lg'
                          placeholder='Course'
                          options={options}
                          onChange={(value) => {
                            field.onChange(value)
                          }}
                        />
                      )}
                    />
                  )}
                </SignalConsumerWithSelector>
                <DatePicker setValue={(value?: DateRange) => setValue('start_end_date', value)} />
              </div>
            )}
          </div>
        </div>

        {userId ? (
          <div className='flex flex-col gap-[--space-x2]'>
            <span className='base-caption-2-caps text-[--foreground-muted]'>Status</span>
            <SignalConsumerWithSelector signal={optionsSignal} selector={(selection) => selection.status}>
              {({ value: { options } }) => (
                <Controller
                  control={control}
                  name='status'
                  render={({ field }) => <RadioField {...field} value={field.value?.value} options={options} />}
                />
              )}
            </SignalConsumerWithSelector>
          </div>
        ) : null}
      </div>

      <div className='mt-auto flex flex-col gap-[--space-x1-5]'>
        {userId ? (
          <>
            <Button type='submit' onClick={handleSubmit(onSubmit)} variant='primary-accent' size='lg'>
              {t('saveChanges')}
            </Button>

            <Button
              onClick={() => {
                sheetSignal((draft) => {
                  draft.item = null
                  draft.state = false
                })
              }}
              variant='secondary-accent'
              size='lg'
            >
              {t('close')}
            </Button>
          </>
        ) : (
          <>
            <Button type='submit' onClick={handleSubmit(onSubmit)} variant='primary-accent' size='lg'>
              {t('addUser')}
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
