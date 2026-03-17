import { useForm, Controller } from 'react-hook-form'
import { Fragment, useEffect } from 'react'
import { Button, InputField } from '@new_components'
import { useSignal } from '@hooks'
import { useTranslation } from 'react-i18next'
import { signInApi } from '@src/modules/Auth/api'
import { useAuthUpdater } from '@src/context/AuthProvider'
import { toast } from 'sonner'
import { SignalConsumer } from '@/components'
import { getRouteApi } from '@tanstack/react-router'
import { ROLES } from '@/constants/roles'

type FormFields = {
  lastname: string
  firstname: string
}

type Props = {
  onBack?: () => void
  phoneNumber: string
  defaultValues?: Partial<FormFields>
}

const router = getRouteApi('__root__')

export function UserInformationStep({ phoneNumber, defaultValues }: Props) {
  const navigate = router.useNavigate()
  const setUserInfo = useAuthUpdater()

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
    setError,
  } = useForm<FormFields>({
    defaultValues: {
      lastname: defaultValues?.lastname || '',
      firstname: defaultValues?.firstname || '',
    },
  })

  useEffect(() => {
    setFocus('lastname')
  }, [setFocus])

  function onSubmit(data: FormFields) {
    localStorage.removeItem('token')

    loadingSignal.value = true

    signInApi('/step_three', 'post', {
      data: {
        ...data,
        phone_number: phoneNumber,
        locale: language,
      },
    })
      .then((res) => {
        const data = res?.data
        if (data.token) {
          localStorage.setItem('token', data.token)
        }
        setUserInfo(data.user_info ?? null)

        // Redirect based on user role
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
      })
      .catch((error) => {
        const errors = error?.data?.errors
        if (errors) {
          if (errors.lastname) {
            setError('lastname', { message: errors.lastname })
          }
          if (errors.firstname) {
            setError('firstname', { message: errors.firstname })
          }
        } else {
          toast.error(error?.data?.message || t('somethingWentWrong'), {
            position: 'top-right',
            richColors: true,
          })
        }
      })
      .finally(() => {
        loadingSignal.value = false
      })
  }

  return (
    <Fragment>
      <div className='flex flex-col gap-[--space-x6] p-[--space-x5]'>
        <div className='flex flex-col gap-[--space-x2] text-left'>
          <h1 className='base-accent-title-2 text-[--foreground-default]'>{t('tellUs')}</h1>
          <p className='base-paragraph-1 text-[--foreground-soft]'>{t('pleaseEnterYourFirstAndLastName')}</p>
        </div>

        <form className='flex flex-col gap-[--space-x6]' onSubmit={handleSubmit(onSubmit)}>
          <div className='flex flex-col gap-[--space-x4]'>
            <Controller
              name='lastname'
              control={control}
              rules={{
                required: t('fieldIsRequired', { field: t('lastName') }),
                validate: (value) => {
                  if (!value) return t('fieldIsRequired', { field: t('lastName') })
                  return true
                },
              }}
              render={({ field }) => (
                <InputField {...field} required size='lg' label={t('lastName')} bordered error={errors.lastname} />
              )}
            />

            <Controller
              name='firstname'
              control={control}
              rules={{
                required: t('fieldIsRequired', { field: t('firstName') }),
                validate: (value) => {
                  if (!value) return t('fieldIsRequired', { field: t('firstName') })
                  return true
                },
              }}
              render={({ field }) => (
                <InputField {...field} required size='lg' label={t('firstName')} bordered error={errors.firstname} />
              )}
            />
          </div>

          <SignalConsumer signal={loadingSignal}>
            {({ value }) => (
              <Button variant='primary-accent' size='lg' block type='submit' loading={value}>
                {t('hereWeGo')}
              </Button>
            )}
          </SignalConsumer>
        </form>
      </div>
    </Fragment>
  )
}
