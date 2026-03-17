import { PasswordInputField } from '@src/components/form-inputs'
import { useResetPasswordContext } from '@src/context/ResetPasswordContext'
import { resetPasswordApi } from '@src/modules/Auth/api'
import { Button } from '@src/new_components'
import { getRouteApi } from '@tanstack/react-router'
import { Fragment } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'

const router = getRouteApi('__root__')

export default function Step3() {
  const { t } = useTranslation()
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<{ password: string; reset_password: string }>()

  const passResCtx = useResetPasswordContext()
  const navigate = router.useNavigate()

  function onSubmit(data: { password: string; reset_password: string }) {
    resetPasswordApi('step_3', 'post', {
      data: {
        password: data.password,
        contact: passResCtx.contact,
        type: passResCtx.type,
      },
    })
      .then((response) => {
        if (response.status === 200 && response.data) {
          navigate({
            to: '/reset-password/step-4',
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
          <div className='flex w-full flex-col gap-[--space-x6] p-[--space-x6]'>
            <div className='flex flex-col items-center gap-3'>
              <h2 className='base-accent-title-2 text-[--foreground-default]'>{t('newPassword')}</h2>
              <p className='base-paragraph-1 line-clamp-2 text-center text-[--foreground-soft]'>{t('passwordRules')}</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className='w-full'>
              <div className='flex w-full flex-col gap-[--space-x4]'>
                <Controller
                  name='password'
                  control={control}
                  rules={{
                    required: t('passwordIsRequired'),
                    minLength: {
                      value: 7,
                      message: t('passwordMustBeAtLeast7CharactersLong'),
                    },
                    pattern: {
                      value: /(?=.*[0-9])/,
                      message: t('passwordMustContainAtLeast1Number'),
                    },
                  }}
                  render={({ field }) => (
                    <PasswordInputField {...field} placeholder={t('newPassword')} error={errors.password} />
                  )}
                />
                <Controller
                  name='reset_password'
                  control={control}
                  rules={{
                    required: t('repeatPassword'),
                    validate: (value, { password }) => {
                      if (value !== password) return t('passwordsDoNotMatch')
                    },
                  }}
                  render={({ field }) => (
                    <PasswordInputField {...field} placeholder={t('repeatPassword')} error={errors.reset_password} />
                  )}
                />
              </div>
            </form>

            <Button variant='primary-accent' block size='lg' onClick={handleSubmit(onSubmit)}>
              {t('resetPassword')}
            </Button>
          </div>
        </div>
      </section>
    </Fragment>
  )
}
