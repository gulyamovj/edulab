import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  InputField,
  InputMaskField,
  SingleSelectField,
  TextareaField,
} from '@/new_components'
import type { SingleSelectOption } from '@/new_components/core/SelectField/SingleSelectField'
import { cn } from '@/utils'
import * as Checkbox from '@radix-ui/react-checkbox'
import { Check } from 'lucide-react'
import { Controller, useForm } from 'react-hook-form'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

type FormFields = {
  phone: string
  fullname: string
  comment?: string
  reason_for_deletion: SingleSelectOption<number> | null
  confirm_deletion: boolean
}

export default function AccountDeletionPage() {
  const { t } = useTranslation()
  const [isSubmitted, setIsSubmitted] = useState(false)
  const { control, formState, handleSubmit } = useForm<FormFields>({
    mode: 'onChange',
    defaultValues: {
      phone: '',
      fullname: '',
      comment: '',
      reason_for_deletion: null,
      confirm_deletion: false,
    },
  })

  const reasonOptions = [
    { label: t('accountDeletionReasonNoLongerNeedPlatform'), value: 1 },
    { label: t('accountDeletionReasonCoursesNotMeet'), value: 2 },
    { label: t('accountDeletionReasonFoundAnotherPlatform'), value: 3 },
    { label: t('accountDeletionReasonTechnicalIssues'), value: 4 },
    { label: t('accountDeletionReasonOther'), value: 5 },
  ]

  const onSubmit = () => {
    setIsSubmitted(true)
  }

  return (
    <div className='page__wrapper flex flex-col'>
      <div className='page__top py-[--space-x4]'>
        <div className='container-1200'>
          <div className='breadcrumbs'>
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink to='/main'>{t('home')}</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{t('privacyPolicy')}</BreadcrumbPage>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{t('accountDeletion')}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </div>
      </div>

      <section className='pb-[80px] pt-[--space-x5]'>
        <div className='container-1200'>
          <div className='mx-auto flex w-full max-w-[520px] flex-col gap-[--space-x8]'>
            {isSubmitted ? (
              <div className='flex flex-col gap-[--space-x5] rounded-2xl border border-[--border-muted] px-[--space-x4] pb-[--space-x6] pt-[--space-x4] text-[--foreground-default]'>
                <div className='flex items-center gap-[--space-x4]'>
                  <span className='icon'>
                    <svg width='40' height='40' viewBox='0 0 40 40' fill='none' xmlns='http://www.w3.org/2000/svg'>
                      <g clip-path='url(#clip0_5530_43829)'>
                        <path
                          d='M20 40C31.0457 40 40 31.0457 40 20C40 8.9543 31.0457 0 20 0C8.9543 0 0 8.9543 0 20C0 31.0457 8.9543 40 20 40Z'
                          fill='var(--success-default)'
                        />
                        <path
                          d='M16.7812 28.5312L8.90625 20.75L11.75 17.8437L16.7812 22.8125L28.25 11.4688L31.0938 14.3438L16.7812 28.5312Z'
                          fill='white'
                        />
                      </g>
                      <defs>
                        <clipPath id='clip0_5530_43829'>
                          <rect width='40' height='40' fill='white' />
                        </clipPath>
                      </defs>
                    </svg>
                  </span>
                  <div className='flex flex-col gap-[--space-1]'>
                    <h3 className='base-title-2'>{t('accountDeletionRequestSubmittedTitle')}</h3>
                    <p className='base-headline-2'>{t('accountDeletionRequestSubmittedSubtitle')}</p>
                  </div>
                </div>
                <div className='flex flex-col gap-[--space-x2] text-balance md:flex-row'>
                  <p className='base-caption-1'>{t('accountDeletionRequestSubmittedBody')}</p>
                  <p className='base-caption-1'>
                    {t('accountDeletionTimeframePrefix')}{' '}
                    <span className='base-caption-1-caps'>{t('accountDeletionTimeframeDays')}</span>{' '}
                    {t('accountDeletionTimeframeSuffix')}
                  </p>
                </div>
                <div className='flex flex-col gap-[--space-x2]'>
                  <p className='base-caption-1'>
                    {t('accountDeletionRequestSubmittedContact')}{' '}
                    <a className='text-[--info-default]' href='mailto:letitechservice@gmail.com'>
                      letitechservice@gmail.com
                    </a>
                  </p>
                </div>
              </div>
            ) : (
              <>
                <div className='flex flex-col gap-[--space-x2] text-[--foreground-default]'>
                  <h1 className='base-title-1'>{t('accountDeletion')}</h1>
                  <p className='base-text'>{t('accountDeletionDesc')}</p>
                </div>
                <div className='flex flex-col gap-[--space-x5] rounded-2xl border border-[--border-muted] p-[--space-x4] text-[--foreground-default]'>
                  <h2 className='base-title-3'>{t('requestAccountDeletion')}</h2>

                  <form className='flex flex-col gap-[--space-x5]' onSubmit={handleSubmit(onSubmit)}>
                    <div className='flex flex-col gap-[--space-x3]'>
                      <Controller
                        render={({ field }) => (
                          <InputMaskField
                            {...field}
                            size='lg'
                            // eslint-disable-next-line no-nonoctal-decimal-escape
                            mask='+\9\9\8\ 99 999 99 99'
                            required
                            bordered
                            placeholder={`${t('phoneNumber')} *`}
                          />
                        )}
                        rules={{
                          required: true,
                          validate: (value) => {
                            const digitsOnly = String(value || '').replace(/\D/g, '')
                            return digitsOnly.length === 12
                          },
                        }}
                        name='phone'
                        control={control}
                      />

                      <Controller
                        control={control}
                        name='fullname'
                        rules={{ required: true }}
                        render={({ field }) => <InputField {...field} size='lg' bordered label={t('fullName')} />}
                      />

                      <Controller
                        control={control}
                        name='reason_for_deletion'
                        render={({ field }) => (
                          <SingleSelectField
                            {...field}
                            size='lg'
                            options={reasonOptions}
                            bordered
                            label={t('reasonForDeletion')}
                            placeholder={t('reasonForDeletion')}
                          />
                        )}
                      />
                      <Controller
                        control={control}
                        name='comment'
                        render={({ field }) => <TextareaField {...field} size='lg' label={t('comment')} />}
                      />

                      <Controller
                        control={control}
                        name='confirm_deletion'
                        rules={{
                          validate: (value) => value === true,
                        }}
                        render={({ field }) => (
                          <label className='flex cursor-pointer items-start justify-start gap-[--space-x2]'>
                            <Checkbox.Root
                              checked={field.value}
                              onCheckedChange={(checked) => field.onChange(checked)}
                              className={cn(
                                'focus-contrast relative mt-[2px] flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded border-2 transition-colors',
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
                            <span className='base-text text-[--foreground-default]'>
                              {t('accountDeletionCheckboxText')}
                            </span>
                          </label>
                        )}
                      />
                    </div>
                    <Button size='lg' variant='primary-error' type='submit' disabled={!formState.isValid}>
                      {t('submitDeletionRequest')}
                    </Button>
                  </form>
                </div>
                <div className='flex flex-col gap-[--space-x1-5] rounded-2xl border border-[--border-muted] p-[--space-x4] text-[--foreground-default]'>
                  <h3 className='base-headline-1'>{t('accountDeletionTimeframe')}</h3>
                  <p className='base-paragraph-1'>
                    {t('accountDeletionTimeframePrefix')}{' '}
                    <span className='base-headline-2'>{t('accountDeletionTimeframeDays')}</span>{' '}
                    {t('accountDeletionTimeframeSuffix')}
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
