import { InputOTP, InputOTPGroup, InputOTPSlot } from '@src/components/form-inputs'
import { useResetPasswordContext } from '@src/context/ResetPasswordContext'
import { resetPasswordApi } from '@src/modules/Auth/api'
import { Button, Link } from '@src/new_components'
import { getRouteApi } from '@tanstack/react-router'
import { ChevronLeft } from 'lucide-react'
import { Fragment, useEffect, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'sonner'
import Timer from '../components/Timer'
import { useTranslation } from 'react-i18next'

const router = getRouteApi('__root__')

export default function Step2() {
  const { control, handleSubmit, watch, setFocus } = useForm<{ code: string }>()
  const { t } = useTranslation()
  const passResCtx = useResetPasswordContext()
  const navigate = router.useNavigate()
  const [isActive, setIsActive] = useState(true)

  // Set focus to the code input when the component mounts
  useEffect(() => {
    if (isActive) {
      setFocus('code')
    }
  }, [isActive])

  // Automatically submit when the code is complete (4 digits)
  useEffect(() => {
    const subscription = watch((value) => {
      if (value.code && value.code.length === 4) {
        handleSubmit(onSubmit)()
      }
    })

    return () => subscription.unsubscribe()
  }, [control, handleSubmit])

  function onSubmit(data: { code: string }) {
    resetPasswordApi('step_2', 'post', {
      data: {
        code: data.code,
        contact: passResCtx.contact,
        type: passResCtx.type,
      },
    })
      .then((response) => {
        if (response.status === 200 && response.data) {
          navigate({
            to: '/reset-password/step-3',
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

  function resendCode() {
    resetPasswordApi('step_1', 'post', {
      data: {
        contact: passResCtx.contact,
        type: passResCtx.type,
      },
    })
      .then((response) => {
        if (response.status === 200 && response.data) {
          toast.success(response.data, {
            position: 'top-right',
            richColors: true,
          })
          setIsActive(true)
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
          {/* Header with Back link */}
          <div className='flex w-full justify-between px-[--space-x6] py-[--space-x5]'>
            <Link to='/reset-password/step-1' className='flex items-center gap-2.5'>
              <ChevronLeft size='24' /> <span className='base-paragraph-1 text-[--foreground-soft]'>{t('back')}</span>
            </Link>
          </div>

          {/* Body */}
          <div className='flex flex-col items-center gap-[--space-x6] p-[--space-x8] pt-[--space-x4]'>
            <div className='flex max-w-72 flex-col items-center gap-3'>
              <h2 className='base-accent-title-2 text-[--foreground-default]'>{t('enterCode')}</h2>

              <p className='base-paragraph-1 line-clamp-2 text-center text-[--foreground-soft]'>
                {t('weHaveSentCode', {
                  type: passResCtx.type === 'EMAIL' ? 'email' : 'sms',
                  contact: passResCtx.contact,
                })}
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className='w-full'>
              <div className='flex max-w-72 flex-col items-center gap-[--space-x7]'>
                <Controller
                  control={control}
                  name='code'
                  render={({ field }) => (
                    <InputOTP {...field} maxLength={4}>
                      <InputOTPGroup>
                        <InputOTPSlot index={0} />
                      </InputOTPGroup>
                      <InputOTPGroup>
                        <InputOTPSlot index={1} />
                      </InputOTPGroup>
                      <InputOTPGroup>
                        <InputOTPSlot index={2} />
                      </InputOTPGroup>
                      <InputOTPGroup>
                        <InputOTPSlot index={3} />
                      </InputOTPGroup>
                    </InputOTP>
                  )}
                />

                {!isActive ? (
                  <Button variant='ghost-neutral' size='sm' onClick={resendCode}>
                    {t('sendCodeAgain')}
                  </Button>
                ) : (
                  <p className='base-paragraph-1 text-center text-[--foreground-soft]'>
                    <Timer contact={passResCtx.contact} type={passResCtx.type} setIsActive={setIsActive} />
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>
    </Fragment>
  )
}
