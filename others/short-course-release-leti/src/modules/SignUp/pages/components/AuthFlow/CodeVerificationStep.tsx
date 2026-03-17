import { useForm, Controller } from 'react-hook-form'
import { Fragment, useEffect, useState } from 'react'
import { FunctionButton } from '@new_components'
import { useSignal } from '@hooks'
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@src/components/form-inputs'
import { ChevronLeft } from 'lucide-react'
import Timer from '../Timer'
import { signInApi } from '@src/modules/Auth/api'
import { useTranslation } from 'react-i18next'
import { useAuthUpdater } from '@src/context/AuthProvider'
import { getRouteApi } from '@tanstack/react-router'
import { REGEXP_ONLY_DIGITS } from 'input-otp'
import { ROLES } from '@/constants/roles'

type FormFields = {
  code: string
}

type Props = {
  onBack?: () => void
  onSuccess: () => void
  phoneNumber: string
}

const router = getRouteApi('__root__')

export function CodeVerificationStep({ phoneNumber, onBack, onSuccess }: Props) {
  const navigate = router.useNavigate()
  const setUserInfo = useAuthUpdater()

  const {
    t,
    i18n: { language },
  } = useTranslation()
  const loadingSignal = useSignal(false)
  const [isActive, setIsActive] = useState(true)

  const {
    control,
    handleSubmit,
    setFocus,
    setError,
    watch,
    formState: { errors },
  } = useForm<FormFields>({
    defaultValues: { code: '' },
  })

  const code = watch('code')

  useEffect(() => {
    setFocus('code')
  }, [setFocus])

  useEffect(() => {
    if (code?.length === 4 && /^\d{4}$/.test(code)) {
      handleSubmit(onSubmit)()
    }
  }, [code, handleSubmit])

  function resendCode() {
    setIsActive(true)
  }

  function onSubmit({ code }: FormFields) {
    const trimmedCode = code.trim()

    if (trimmedCode.length !== 4 || !/^\d{4}$/.test(trimmedCode)) {
      setError('code', { message: t('enterValidVerificationCode') })
      return
    }

    loadingSignal.value = true
    localStorage.removeItem('token')

    signInApi('/step_two', 'post', {
      data: { locale: language, phone_number: phoneNumber, code: trimmedCode },
    })
      .then((res) => {
        const data = res?.data
        if (data && !data.sign_up_required) {
          if (data.token) {
            localStorage.setItem('token', data.token)
          }

          setUserInfo(data.user_info ?? null)

          if (
            data.user_info?.roles_map &&
            (data.user_info.roles_map[ROLES.ADMIN] || data.user_info.roles_map[ROLES.SUPER_ADMIN])
          ) {
            navigate({ to: '/admin/panel/analytics', replace: true })
          } else if (data.user_info?.roles_map && data.user_info.roles_map[ROLES.TEACHER]) {
            navigate({ to: '/teacher/dashboard', replace: true })
          } else if (data.user_info?.roles_map && data.user_info.roles_map[ROLES.STUDENT]) {
            // CHANGED: Added required search parameter for learner/main route
            navigate({ to: '/learner/main', search: { search: '' }, replace: true })
          } else {
            navigate({ to: '/', replace: true })
          }
        } else {
          onSuccess()
        }
      })
      .catch((error) => {
        setError('code', {
          message: error?.data?.message || t('invalidCode'),
        })
      })
      .finally(() => {
        loadingSignal.value = false
      })
  }

  return (
    <Fragment>
      <div className='flex flex-col'>
        <div className='flex justify-between gap-[--space-x4] px-[--space-x5] pt-[--space-x4]'>
          <FunctionButton leftContent={<ChevronLeft />} variant='primary' onClick={onBack}>
            {t('back')}
          </FunctionButton>
        </div>

        <div className='flex flex-col gap-[--space-x6] p-[--space-x5] pb-[--space-x6]'>
          <div className='flex flex-col gap-[--space-x3] text-center'>
            <h2 className='base-accent-title-2 text-[--foreground-default]'>{t('enterCode')}</h2>

            <p className='base-paragraph-1 text-[--foreground-soft]'>
              {t('weHaveSentCodeTo')}&nbsp;
              <span className='block font-semibold'>{phoneNumber}</span>
            </p>
          </div>

          <div className='flex flex-col items-center gap-[--space-x7]'>
            <form className='flex flex-col gap-[--space-x5]' onSubmit={handleSubmit(onSubmit)}>
              <Controller
                name='code'
                control={control}
                rules={{
                  required: t('codeRequired'),
                  minLength: { value: 4, message: t('enterFull4DigitCode') },
                  maxLength: { value: 4, message: t('codeShouldBe4Digits') },
                  pattern: { value: /^\d+$/, message: t('onlyDigitsAllowed') },
                }}
                render={({ field }) => (
                  <div className='flex flex-col gap-[--space-x7]'>
                    <InputOTP pattern={REGEXP_ONLY_DIGITS} maxLength={4} {...field}>
                      <InputOTPGroup>
                        <InputOTPSlot index={0} />
                        <InputOTPSlot index={1} />
                        <InputOTPSlot index={2} />
                        <InputOTPSlot index={3} />
                      </InputOTPGroup>
                    </InputOTP>
                    {errors.code && (
                      <span className='base-paragraph-1 text-center text-[--error-default]'>{errors.code.message}</span>
                    )}
                  </div>
                )}
              />
            </form>

            {!isActive ? (
              <FunctionButton variant='primary' onClick={resendCode}>
                {t('sendCodeAgain')}
              </FunctionButton>
            ) : (
              <p className='base-paragraph-1 text-center text-[--foreground-soft]'>
                <Timer setIsActive={setIsActive} />
              </p>
            )}
          </div>
        </div>
      </div>
    </Fragment>
  )
}
