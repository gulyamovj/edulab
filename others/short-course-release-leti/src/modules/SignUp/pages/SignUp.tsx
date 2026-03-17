import { SignalConsumer } from '@components'
import { Controller, useForm } from 'react-hook-form'
import { Fragment, useEffect } from 'react'
import { useSignal } from '@hooks'
import { Button, InputField, InputMaskField, Link } from '@new_components'
import { useTranslation } from 'react-i18next'
import { getRouteApi } from '@tanstack/react-router'
import { PasswordInputField } from '@src/components/form-inputs'
import { path } from 'ramda'
import { signUpApi } from '@src/modules/Auth/api'
import { toast } from 'sonner'
import { uzbPhoneRegex } from '@helpers/regex'

type FormFields = {
  firstName: string
  lastName: string
  phone: string
  email: string
  password: string
  confirmPassword: string
}

const router = getRouteApi('__root__')

export default function SignUp() {
  const navigate = router.useNavigate()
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
    resolver: (values) => {
      let errors: Record<string, unknown> | undefined = undefined
      const firstNameValue = values.firstName.trim()
      const phoneValue = values.phone.trim()
      const passValue = values.password.trim()
      const confirmPassValue = values.confirmPassword.trim()

      if (!phoneValue.length && !firstNameValue.length) {
        errors = {}
        errors.general = { type: 'custom', message: 'Please, provide either Email or Phone' }
        errors.username = { type: 'no_message', message: '' }
      } else if (!firstNameValue.length && !uzbPhoneRegex.test(phoneValue)) {
        errors = {}
        errors.phone = { type: 'invalid', message: 'Invalid format' }
      }
      if (!passValue.length) {
        if (!errors) errors = {}

        errors.password = { type: 'required', message: 'This field is required' }
      }

      if (passValue !== confirmPassValue) {
        if (!errors) errors = {}

        errors.password = { type: 'required', message: 'Passwords do not match.' }
      }

      return {
        values: errors ? {} : values,
        errors: errors ? errors : {},
      }
    },
    defaultValues: {
      firstName: '',
      lastName: '',
      phone: '',
      email: '',
      password: '',
    },
  })

  useEffect(() => {
    setFocus('firstName')
  }, [])

  function onSubmit(data: FormFields) {
    loadingSignal.value = true

    signUpApi('', 'post', {
      data: {
        password: data.password,
        locale: language,
        firstname: data.firstName,
        lastname: data.lastName,
        phone: data.phone,
        email: data?.email,
      },
    })
      .then((res) => {
        if (res.data) {
          toast.success(t('successSignUp'), {
            position: 'top-right',
            richColors: true,
          })
          navigate({ to: '/login', replace: true })
        }
      })
      .catch((error) => {
        toast.error(error?.data?.message || 'Error', {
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
      <section className='flex w-full gap-2 p-[--space-x10]'>
        {/* Container */}
        <div className='mx-auto flex w-full max-w-[450px] flex-col items-center rounded-lg bg-[--background-surface-1]'>
          {/* Body */}
          <div className='flex w-full flex-col gap-[--space-x6] p-[--space-x5]'>
            {/* Headline */}
            <div className='flex flex-col items-center gap-[--space-x2]'>
              <h1 className='base-accent-title-2 text-center text-[--foreground-default]'>{t('createAccount')}</h1>
              <p className='base-paragraph-1 text-center text-[--foreground-soft]'>
                {t('accessAllCoursesAndTrackYourLearningProgress')}
              </p>
            </div>

            {/* Form */}
            <form className='flex flex-col gap-[--space-x4]' onSubmit={handleSubmit(onSubmit)}>
              <div className='flex flex-col gap-[--space-x2-5]'>
                <Controller
                  render={({ field }) => (
                    <InputField
                      {...field}
                      required
                      size='lg'
                      bordered
                      placeholder={t('firstName')}
                      error={errors.firstName}
                    />
                  )}
                  rules={{
                    required: true,
                  }}
                  name='firstName'
                  control={control}
                />
                <Controller
                  render={({ field }) => (
                    <InputField {...field} size='lg' bordered placeholder={t('lastName')} error={errors.lastName} />
                  )}
                  name='lastName'
                  control={control}
                />
              </div>

              <div className='flex flex-col gap-[--space-x2-5]'>
                <Controller
                  render={({ field }) => (
                    <InputMaskField
                      {...field}
                      size='lg'
                      // eslint-disable-next-line no-nonoctal-decimal-escape
                      mask='+\9\9\8\ 99 999 99 99'
                      required
                      bordered
                      placeholder={t('phoneNumber')}
                      error={errors.phone}
                    />
                  )}
                  rules={{
                    required: true,
                  }}
                  name='phone'
                  control={control}
                />
                <Controller
                  render={({ field }) => (
                    <InputField {...field} size='lg' bordered placeholder={t('email')} error={errors.email} />
                  )}
                  name='email'
                  control={control}
                />
              </div>

              <div className='flex flex-col gap-[--space-x3]'>
                <Controller
                  render={({ field }) => (
                    <PasswordInputField {...field} required placeholder={t('password')} error={errors.password} />
                  )}
                  rules={{
                    required: true,
                  }}
                  name='password'
                  control={control}
                />
                <Controller
                  render={({ field }) => (
                    <PasswordInputField {...field} placeholder={t('confirmPassword')} error={errors.confirmPassword} />
                  )}
                  name='confirmPassword'
                  control={control}
                />
              </div>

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
                    {t('createAccount')}
                  </Button>
                )}
              </SignalConsumer>
              {'general' in errors ? (
                <span className='base-caption-1 inline-block text-[--error-default]'>
                  {path(['general', 'message'], errors)}
                </span>
              ) : null}

              <div className='flex flex-col items-center gap-3'>
                <p className='base-caption-1 text-center text-[--foreground-default]'>
                  Creating an account means you’re okay with Leti’s&nbsp;
                  <Link>
                    <span className='font-bold text-[--accent-default] hover:underline'>Terms of service</span>
                  </Link>
                  &nbsp;and&nbsp;
                  <Link>
                    <span className='font-bold text-[--accent-default] hover:underline'>Privacy policy</span>
                  </Link>
                </p>
              </div>
            </form>
          </div>
          {/* Bottom */}
          <div className='flex w-full flex-col items-center justify-center gap-3 border-t border-[--border-muted] py-[--space-x3]'>
            <h2 className='base-paragraph-1'>
              <span className='text-[--foreground-default]'>Already have an account?</span>&nbsp;
              <Link className='text-[--accent-default] hover:underline' to='/login'>
                {t('logIn')}
              </Link>
            </h2>
          </div>
        </div>
      </section>
    </Fragment>
  )
}
