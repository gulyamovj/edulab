import { SignalConsumer } from '@components'
import { signInApi } from '@src/modules/Auth/api'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { Fragment, useEffect } from 'react'
import { useSignal } from '@hooks'
import { Button, InputMaskField } from '@new_components'
import { useTranslation } from 'react-i18next'
import { Call } from 'iconsax-react'

type FormFields = {
  phone_number: string
  password?: string
}

type Props = {
  onSuccess: (submittedPhone: string) => void
}

export function PhoneNumberStep({ onSuccess }: Props) {
  const loadingSignal = useSignal(false)
  const {
    t,
    i18n: { language },
  } = useTranslation()

  const {
    control,
    handleSubmit,
    formState: { errors },
    setFocus,
  } = useForm<FormFields>({
    defaultValues: {
      phone_number: '',
    },
  })

  useEffect(() => {
    setFocus('phone_number')
  }, [])

  function onSubmit(data: FormFields) {
    const phoneNumber = data.phone_number

    loadingSignal.value = true

    signInApi('/step_one', 'post', {
      data: { locale: language, phone_number: phoneNumber, password: data.password ?? undefined },
    })
      .then(() => {
        onSuccess(phoneNumber)
      })
      .catch((error) => {
        toast.error(error?.data?.message || t('somethingWentWrong'), {
          position: 'top-right',
          richColors: true,
        })
      })
      .finally(() => {
        loadingSignal.value = false
      })
  }

  return (
    <Fragment>
      <div className='flex flex-col gap-[--space-x6] p-[--space-x5]'>
        <div className='flex flex-col gap-[--space-x2] text-left'>
          <h1 className='base-accent-title-2 text-[--foreground-default]'>{t('welcomeToLeti')}</h1>
          <p className='base-paragraph-1 text-[--foreground-soft]'>{t('continueLearningAndGrowingWithLeti')}</p>
        </div>

        <form className='flex flex-col gap-[--space-x4]' onSubmit={handleSubmit(onSubmit)}>
          <Controller
            render={({ field }) => (
              <InputMaskField
                {...field}
                size='lg'
                label={t('phoneNumber')}
                // eslint-disable-next-line no-nonoctal-decimal-escape
                mask='+\9\9\8\ 99 999 99 99'
                bordered
                placeholder='+998 90 123 45 67'
                error={errors.phone_number}
                leftContent={<Call size={24} className='fill-current' />}
              />
            )}
            name='phone_number'
            control={control}
          />

          <SignalConsumer signal={loadingSignal}>
            {({ value }) => (
              <Button
                variant='primary-accent'
                size='lg'
                block
                type='submit'
                loading={value}
                onClick={(e) => {
                  handleSubmit(onSubmit)(e)
                }}
              >
                {t('continue')}
              </Button>
            )}
          </SignalConsumer>
        </form>
      </div>
    </Fragment>
  )
}
