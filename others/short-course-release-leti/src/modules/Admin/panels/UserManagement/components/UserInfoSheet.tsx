import { Data, defaultRequestValue } from '@helpers/httpClient'
import { Target, useSignal } from '@hooks'
import { FileType, Sheet, SheetContent, SheetHeader, SheetTitle } from '@new_components'
import { definitions } from '@schema'
import { SignalConsumer } from '@components'
import { ReactNode, useEffect } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { pathOr, propOr } from 'ramda'
import { toast } from 'sonner'
import { typesApi } from '@modules/Types/api'
import { changeSignalStatus } from '@helpers/changeSignalStatus'
import { userApi } from '@modules/User/api'
import UserInfoForm from './UserInfoForm'
import { DialogProps } from '@radix-ui/react-dialog'
import { coursesApi } from '../../Courses/api'
import { DateRange } from 'react-day-picker'
import { accountApi } from '@/modules/Admin/api'
import { useTranslation } from 'react-i18next'

type Props = {
  title?: ReactNode
  description?: string
  user?: definitions['UserShortInfoDTO'] | null
  signal: Target<{ state: boolean; item?: definitions['UserShortInfoDTO'] | null }>
} & DialogProps

export type OptionsData = {
  roles: { loading: boolean; options: { label: string; value: string }[] }
  status: { loading: boolean; options: { label: string; value: string }[] }
  courses: { loading: boolean; options: { label: string; value: number }[] }
}

type Option<T extends string | number> = { label: string; value: T }

export type FormFields = {
  profile_pic: FileType | null
  lastname: string
  firstname: string
  email?: string
  phone: string
  roles: Option<string> | null
  status: Option<string> | null
  enroll_to_course: boolean
  course: Option<number> | null
  start_end_date?: DateRange | null
}

const defaultValues: FormFields = {
  profile_pic: null,
  firstname: '',
  lastname: '',
  email: '',
  phone: '',
  roles: null,
  status: null,
  enroll_to_course: false,
  course: null,
  start_end_date: null,
}

export function UserInfoSheet({ open, defaultOpen, modal, user, signal, description, onOpenChange, ...props }: Props) {
  const { t } = useTranslation()
  const userDataSignal = useSignal<Data<definitions['UserTabInfoDTO'] | null>>(defaultRequestValue)
  const optionsSignal = useSignal<OptionsData>({
    roles: { loading: false, options: [] },
    status: { loading: false, options: [] },
    courses: { loading: false, options: [] },
  })

  const submitLoading = useSignal(false)
  const formMethods = useForm<FormFields>({ defaultValues })

  const isEditMode = !!user?.id

  useEffect(() => {
    if (open) {
      optionsSignal((draft) => {
        draft.roles.loading = true
        draft.status.loading = true
        draft.courses.loading = true
      })

      typesApi('{variable}', 'get', { pathParams: { variable: 'role' } })
        .then(({ data }) => {
          optionsSignal((draft) => {
            draft.roles.loading = false
            draft.roles.options = data.map((item) => ({
              label: propOr('', 'label', item),
              value: `${propOr(-1, 'value', item)}`,
            })) as { label: string; value: string }[]
          })
        })
        .catch((error) => {
          optionsSignal((draft) => {
            draft.roles.loading = false
          })
          toast.error(pathOr('Error', ['data', 'message'], error), {
            position: 'top-right',
            richColors: true,
          })
        })

      typesApi('{variable}', 'get', { pathParams: { variable: 'user_status' } })
        .then(({ data }) => {
          optionsSignal((draft) => {
            draft.status.loading = false
            draft.status.options = data.map((item) => ({
              label: propOr('', 'label', item),
              value: propOr('', 'value', item),
            })) as { label: string; value: string }[]
          })
        })
        .catch((error) => {
          optionsSignal((draft) => {
            draft.status.loading = false
          })
          toast.error(pathOr('Error', ['data', 'message'], error), {
            position: 'top-right',
            richColors: true,
          })
        })

      coursesApi('all', 'get')
        .then(({ data }) => {
          optionsSignal((draft) => {
            draft.courses.loading = false
            draft.courses.options = data.map((item) => ({
              label: item?.title ?? '',
              value: item?.id ?? -1,
            }))
          })
        })
        .catch((error) => {
          optionsSignal((draft) => {
            draft.courses.loading = false
          })
          toast.error(error?.data?.message || 'Error', {
            position: 'top-right',
            richColors: true,
          })
        })

      if (user?.id) {
        changeSignalStatus(userDataSignal, 'loading')
        userApi('{id}', 'get', { pathParams: { id: user.id } })
          .then(({ data }) => {
            changeSignalStatus(userDataSignal, 'idle', { data })
            userDataSignal((draft) => {
              draft.data = data
            })
            formMethods.reset({
              profile_pic: data.profile_photo,
              lastname: data.lastname,
              firstname: data.firstname,
              phone: data.phone,
              email: data.email,
              roles: data.roles ? { label: data.roles[0].label, value: `${data.roles[0].value}` } : null,
              status: data.status,
            })
          })
          .catch((error) => {
            changeSignalStatus(userDataSignal, 'idle', { error })
            toast.error(pathOr('Error', ['data', 'message'], error), {
              position: 'top-right',
              richColors: true,
            })
          })
      }
    }
  }, [open])

  function onModalClose() {
    signal((draft) => {
      draft.state = false
      draft.item = null
    })
  }

  const onSubmit = (data: FormFields) => {
    submitLoading.value = true

    if (isEditMode) {
      userApi('', 'post', {
        data: {
          profile_pic: data.profile_pic?.src,
          lastname: data.lastname,
          firstname: data.firstname,
          phone: data.phone,
          email: data.email,
          role_ids: [data?.roles?.value],
          status: data?.status?.value,
          id: userDataSignal.getValue().data?.id!,
        },
      })
        .then(() => {
          toast.success(t('updatedSuccessfully'), {
            richColors: true,
            position: 'top-right',
          })
          formMethods.reset(defaultValues)
          signal((draft) => {
            draft.item = null
            draft.state = false
          })
        })
        .catch((error) => {
          toast.error(pathOr('Error', ['data', 'message'], error), {
            position: 'top-right',
            richColors: true,
          })
        })
        .finally(() => {
          submitLoading.value = false
        })
    } else {
      accountApi('enrollment/', 'post', {
        data: {
          profile_pic: data.profile_pic?.src,
          lastname: data.lastname,
          firstname: data.firstname,
          phone: data.phone,
          email: data.email,
          roles: [data?.roles?.value],
          course_id: data?.course?.value,
          valid_from: data?.start_end_date?.from,
          valid_until: data?.start_end_date?.to,
          account_type: data?.roles?.value === '4' ? 'STUDENT' : data.roles?.value === '3' ? 'STAFF' : 'ADMINISTRATION',
        },
      })
        .then(() => {
          toast.success(
            data?.enroll_to_course ? t('accountHasBeenCreatedAndEnrolledToCourse') : t('accountHasBeenCreated'),
            { richColors: true, position: 'top-right' },
          )
          formMethods.reset(defaultValues)
          signal((draft) => {
            draft.item = null
            draft.state = false
          })
        })
        .catch((error) => {
          toast.error(pathOr('Error', ['data', 'message'], error), {
            position: 'top-right',
            richColors: true,
          })
        })
        .finally(() => {
          submitLoading.value = false
        })
    }
  }

  return (
    <Sheet open={open} defaultOpen={defaultOpen} modal={modal} onOpenChange={onModalClose}>
      <SheetContent description={description}>
        <SheetHeader>
          <SheetTitle> {props.title}</SheetTitle>
        </SheetHeader>
        <form onSubmit={formMethods.handleSubmit(onSubmit)}>
          <FormProvider {...formMethods}>
            <SignalConsumer signal={userDataSignal}>
              {({ value: { data: user } }) => (
                <UserInfoForm
                  userId={user?.id}
                  sheetSignal={signal}
                  optionsSignal={optionsSignal}
                  onSubmit={onSubmit}
                  submitLoading={submitLoading}
                />
              )}
            </SignalConsumer>
          </FormProvider>
        </form>
      </SheetContent>
    </Sheet>
  )
}
