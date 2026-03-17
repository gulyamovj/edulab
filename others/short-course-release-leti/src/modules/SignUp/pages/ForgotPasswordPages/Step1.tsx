import { useResetPasswordContext } from '@src/context/ResetPasswordContext'
import { resetPasswordApi } from '@src/modules/Auth/api'
import { Button, InputField, Link } from '@src/new_components'
import { getRouteApi } from '@tanstack/react-router'
import { ChevronLeft } from 'lucide-react'
import { Fragment, useEffect } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { emailRegex, uzbPhoneRegex } from '@helpers/regex'
import { useTranslation } from 'react-i18next'

const router = getRouteApi('__root__')

export default function Step1() {
  const navigate = router.useNavigate()
  const { t } = useTranslation()
  const {
    control,
    handleSubmit,
    setFocus,
    formState: { errors },
  } = useForm<{ contact: string }>()
  const passResCtx = useResetPasswordContext()

  useEffect(() => {
    setFocus('contact')
  }, [])

  function onSubmit(data: { contact: string }) {
    resetPasswordApi('step_1', 'post', {
      data: {
        contact: data.contact,
        type: emailRegex.test(data.contact) ? 'EMAIL' : uzbPhoneRegex.test(data.contact) ? 'PHONE' : undefined,
      },
    })
      .then((response) => {
        if (response.status === 200 && response.data) {
          toast.success(response.data, {
            position: 'top-right',
            richColors: true,
          })
          passResCtx.contact = data.contact
          passResCtx.type = emailRegex.test(data.contact)
            ? 'EMAIL'
            : uzbPhoneRegex.test(data.contact)
            ? 'PHONE'
            : undefined

          navigate({
            to: '/reset-password/step-2',
            replace: true,
          })
        }
      })
      .catch((error) => {
        toast.error(error?.data?.message || 'Error', {
          position: 'top-right',
          richColors: true,
        })
      })
  }

  return (
    <Fragment>
      <section className='flex w-full gap-2 p-[--space-x10]'>
        <div className='mx-auto flex w-full max-w-[450px] flex-col items-center rounded-lg bg-[--background-surface-1]'>
          <header className='flex w-full items-center justify-between px-[--space-x6] py-[--space-x5]'>
            <Link className='flex items-center gap-2.5' to='/login'>
              <span className='text-[--foreground-default]'>
                <ChevronLeft size='24' />
              </span>
              <h1 className='base-paragraph-1 text-[--foreground-soft]'>{t('back')}</h1>
            </Link>
          </header>
          {/* Body */}
          <div className='flex w-full flex-col items-center gap-[--space-x6] p-[--space-x6] pt-0'>
            <div className='flex flex-col items-center gap-3'>
              <h2 className='base-accent-title-2 text-[--foreground-default]'>{t('enterYourEmailOrPhoneNumber')}</h2>
              <p className='base-paragraph-1 text-[--foreground-soft]'>
                {t('weWillSendYouALinkOrCodeToResetYourPassword')}
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className='w-full'>
              <div className='flex w-full flex-col gap-4'>
                <Controller
                  control={control}
                  name='contact'
                  rules={{
                    required: t('emailOrPhoneNumberIsRequired'),
                    validate: (value) => {
                      if (!value) return t('emailOrPhoneNumberIsRequired')
                      if (emailRegex.test(value)) return true
                      if (uzbPhoneRegex.test(value)) return true
                      return t('invalidEmailOrPhoneNumberFormat')
                    },
                  }}
                  render={({ field }) => (
                    <InputField
                      {...field}
                      size='lg'
                      bordered
                      required
                      placeholder={t('emailOrPhoneNumber')}
                      error={errors.contact}
                    />
                  )}
                />
                <Button variant='primary-accent' size='lg' onClick={handleSubmit(onSubmit)}>
                  {t('send')}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </Fragment>
  )
}
