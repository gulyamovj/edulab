import { useAuth, useAuthUpdater } from '@/context/AuthProvider'
import { useSignal } from '@/hooks'
import { AvatarUpload, Button, FileType, InputField, TextareaField } from '@/new_components'
import { pathOr, propOr } from 'ramda'
import { useEffect, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { profileApi } from '../../api'
import { toast } from 'sonner'
import { Call, TickCircle } from 'iconsax-react'
import { queryClient } from '@/utils'
import { userInfoApi } from '@/modules/Auth/api'
import { formatPhoneNumber } from '@/helpers'

type FormFields = {
  lastname: string
  firstname: string
  phone: string
  email: string
  profile_pic: string | null
  file?: FileType[]
  about_me?: string
}

export function ProfileTab() {
  const { t } = useTranslation()

  const info = useAuth()
  const userInfoUpdater = useAuthUpdater()
  // const uploadLoadingSignal = useSignal(false)
  const profileUpdateLoadingSignal = useSignal(false)
  const [profilePic, setProfilePic] = useState(info?.profile_photo)
  const { control, setValue, handleSubmit } = useForm<FormFields>({
    values: {
      email: propOr('', 'email', info),
      lastname: propOr('', 'lastname', info),
      firstname: propOr('', 'firstname', info),
      phone: formatPhoneNumber(propOr('', 'phone', info)),
      about_me: propOr('', 'about_me', info),
      profile_pic: info?.profile_photo?.src || null,
    },
  })

  useEffect(() => {
    setProfilePic(info?.profile_photo)
  }, [info?.profile_photo])

  // function handleUpload() {
  //   const imgEl = document.createElement('input')
  //   imgEl.type = 'file'
  //   imgEl.accept = 'image/*'
  //   imgEl.onchange = async (e) => {
  //     try {
  //       const files = (e.target as HTMLInputElement)?.files
  //       uploadLoadingSignal.value = true
  //       const res = files && (await handleUploadFile([files[0]]))
  //       if (res?.data?.data[0]?.src) {
  //         setValue('profile_pic', res?.data.data[0].src)
  //         setProfilePic(res?.data.data[0])
  //       }
  //     } catch (error) {
  //       toast.error(pathOr('Error', ['data', 'message'], error), {
  //         position: 'top-right',
  //         richColors: true,
  //       })
  //     } finally {
  //       uploadLoadingSignal.value = false
  //     }
  //   }
  //   imgEl.click()
  // }

  function onSubmit({ email, firstname, lastname, profile_pic, about_me }: FormFields) {
    profileUpdateLoadingSignal.value = true
    profileApi('', 'put', {
      data: {
        email,
        firstname,
        lastname,
        profile_photo: profile_pic,
        about_me,
      },
    })
      .then((res) => {
        queryClient.refetchQueries({ queryKey: [userInfoApi.url] })
        userInfoUpdater(res.data)
        toast.success(t('success'), {
          position: 'top-right',
          richColors: true,
        })
      })
      .catch((error) => {
        toast.error(pathOr('Error', ['data', 'message'], error), {
          position: 'top-right',
          richColors: true,
        })
      })
      .finally(() => {
        profileUpdateLoadingSignal.value = false
      })
  }
  return (
    <div className='flex min-h-full flex-col gap-[--space-x5] rounded-lg bg-[--background-surface-1] p-[--space-x5]'>
      <h2 className='base-footnote-caps text-[--foreground-default]'>{t('myProfile')}</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className='flex flex-col gap-[--space-x5]'>
          <div className='avatar__upload'>
            <AvatarUpload
              onChange={(value) => setValue('profile_pic', value ? value[0].src : null)}
              file={profilePic}
            />
          </div>
          <div className='flex flex-col gap-[--space-x5]'>
            <div className='grid grid-cols-1 gap-[--space-x4] lg:grid-cols-2'>
              <Controller
                name='lastname'
                control={control}
                render={({ field }) => <InputField {...field} bordered size='lg' label={t('lastName')} />}
              />
              <Controller
                name='firstname'
                control={control}
                render={({ field }) => <InputField {...field} bordered size='lg' label={t('firstName')} />}
              />
            </div>
            <div className='grid grid-cols-1 gap-[--space-x4] lg:grid-cols-2'>
              <div className='flex flex-col gap-[--space-x2]'>
                <Controller
                  name='phone'
                  control={control}
                  render={({ field }) => (
                    <InputField
                      {...field}
                      bordered
                      size='lg'
                      label={t('phoneNumber')}
                      disabled
                      leftContent={<Call className='fill-current stroke-current text-[--foreground-default]' />}
                      rightContent={<TickCircle className='text-[--success-default]' />}
                    />
                  )}
                />
                {/*<div className='flex flex-col items-start gap-[--space-x2] text-left'>
                  <p className='base-caption-1 text-[--foreground-default]'>
                    <span className='block'>{t('phoneHintText1')}</span>
                    <span className='block'>{t('phoneHintText2')}</span>
                  </p>
                  <Button type='button' variant='secondary-accent' size='md'>
                    {t('contactSupport')}
                  </Button>
                </div>*/}
              </div>
              <Controller
                name='email'
                control={control}
                render={({ field }) => <InputField {...field} bordered size='lg' label={t('email')} />}
              />
            </div>
            <div>
              <Controller
                name='about_me'
                control={control}
                render={({ field }) => (
                  <TextareaField {...field} size='lg' label={t('aboutMe')} hint={t('aboutMeHintText')} />
                )}
              />
            </div>
          </div>
          <div className='btn__group flex items-center justify-start'>
            <Button type='submit' variant='primary-accent' size='lg'>
              {t('saveChanges')}
            </Button>
          </div>
        </div>
      </form>
    </div>
  )
}
