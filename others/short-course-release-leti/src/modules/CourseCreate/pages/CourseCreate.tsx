import { useAuth } from '@src/context/AuthProvider'
import { categoryApi } from '@src/modules/Category/api'
import {
  AuthorPicker,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  InputField,
  SingleSelectOption,
} from '@src/new_components'
import { useQueryClient } from '@tanstack/react-query'
import { useLoaderData, useNavigate } from '@tanstack/react-router'
import { propOr } from 'ramda'
import { Controller, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { queryOptions } from '@tanstack/react-query'
import { useEffect } from 'react'
import { useSignal } from '@hooks'
import { toast } from 'sonner'
import { SignalConsumer } from '@src/components'
import { courseApi, courseInfoQuery } from '@src/modules/Course/api'
import { staffAllApi } from '@/modules/Staff/api'
import { SingleSelectField } from '@/new_components/core/SelectField/SingleSelectField'

type FieldTypes = {
  title: string
  category: { label: string; value: string | number } | null
  authors: { label: string; value: string | number; src?: string }[]
}

const query = queryOptions({
  queryKey: [`${categoryApi.url}all`],
  queryFn: () =>
    categoryApi('all', 'get').then(({ data }) =>
      data.map((item) => ({ label: propOr<string, typeof item, string>('', 'title', item), value: item.id! })),
    ),
})

export function CourseCreate() {
  const { t } = useTranslation()
  const isCreateRoute = /^\/?course\/create\/info?$/.test(location.pathname)

  // CHANGED: Updated route paths to reflect new AuthorizedLayout > TeacherLayout hierarchy
  const navigate = useNavigate({ from: isCreateRoute ? '/course/create/info' : '/course/create/info/$id' })
  const queryClient = useQueryClient()
  const activeCourse = useLoaderData({
    from: isCreateRoute
      ? '/authorizedLayout/teacherLayout/course/create/info'
      : '/authorizedLayout/teacherLayout/course/create/info/$id',
  })
  const categoryOptionsSignal = useSignal<{ loading: boolean; options: SingleSelectOption<number>[] }>({
    loading: false,
    options: [],
  })
  const authorOptionsSignal = useSignal<{
    loading: boolean
    options: (SingleSelectOption<number> & { src?: string })[]
  }>({
    loading: false,
    options: [],
  })
  const createLoadingSignal = useSignal(false)
  const auth = useAuth()
  const { control, reset, handleSubmit } = useForm<FieldTypes>({
    defaultValues: {
      title: activeCourse?.title || '',
      category:
        (activeCourse?.category && { label: activeCourse.category.title, value: activeCourse.category.id }) || null,
      authors:
        activeCourse?.authors?.map((item) => ({
          label: `${item.lastname || ''} ${item.firstname || ''}`,
          value: item.user_id,
          src: item?.avatar?.url ?? '',
        })) || [],
    },
  })

  useEffect(() => {
    categoryOptionsSignal((draft) => {
      draft.loading = true
    })
    authorOptionsSignal((draft) => {
      draft.loading = true
    })
    queryClient
      .fetchQuery(query)
      .then((res) => {
        categoryOptionsSignal((draft) => {
          draft.loading = false
          draft.options = res
        })
      })
      .catch((error) => {
        categoryOptionsSignal((draft) => {
          draft.loading = false
        })
        toast.error(error?.data?.message || 'Error', {
          position: 'top-right',
          richColors: true,
        })
      })

    staffAllApi()
      .then((data) => {
        if (data) {
          if (auth) {
            const currUser = (data || []).find((item) => item.user_id === auth.id)
            reset({
              authors: [
                {
                  label: `${currUser?.lastname || ''} ${currUser?.firstname || ''}`,
                  value: currUser?.user_id || 0,
                  src: currUser?.profile_pic?.url ?? '',
                },
              ],
            })
          }
          authorOptionsSignal((draft) => {
            draft.loading = false
            draft.options = data.map((item) => ({
              label: `${propOr('', 'lastname', item)} ${propOr('', 'firstname', item)}`,
              value: item.user_id!,
              src: item.profile_pic?.url,
            }))
          })
        }
      })
      .catch(() => {
        authorOptionsSignal((draft) => {
          draft.loading = false
        })
      })
  }, [])

  function onSubmit(data: FieldTypes) {
    createLoadingSignal.value = true
    courseApi('', 'post', {
      data: {
        id: activeCourse?.id,
        title: data.title,
        author_ids: data.authors.map((item) => item.value),
        category_id: data.category?.value,
        // type: activeCourse?.type?.value,
      },
    })
      .then(async ({ data }) => {
        const courseId = `${data.id}`

        await queryClient.invalidateQueries({
          queryKey: courseInfoQuery({ id: courseId }).queryKey,
        })
        await queryClient.fetchQuery(courseInfoQuery({ id: courseId, staleTime: 0 }))

        navigate({ to: '/course/create/type/$id', params: { id: courseId } })
        createLoadingSignal.value = false
      })
      .catch((error) => {
        toast.error(error?.data?.message || 'Error', {
          position: 'top-right',
          richColors: true,
        })
        createLoadingSignal.value = false
      })
  }

  return (
    <div className='min-h-full bg-[--background-page-3]'>
      <div className='py-[--space-x4]'>
        <div className='container-600'>
          <div className='page__title flex flex-col gap-[--space-x5]'>
            <div className='breadcrumbs'>
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink to='/main'>{t('home')}</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbLink to='/teacher/dashboard'>{t('teaching')}</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>{t('courseCreation')}</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </div>
            <div className='flex flex-col gap-[--space-x2]'>
              <h1 className='base-accent-title-2 text-[--foreground-default]'>{t('courseCreation')}</h1>
            </div>
          </div>
        </div>
      </div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className='pb-[--space-x5] pt-[--space-x2]'>
          <div className='container-600'>
            <div className='flex flex-col gap-[--space-x5] rounded-2xl bg-[--background-surface-1] p-[--space-x4]'>
              <div className='flex flex-col gap-[--space-x4]'>
                <Controller
                  control={control}
                  name='title'
                  render={({ field }) => <InputField {...field} size='lg' bordered label={t('addCourseTitle')} />}
                />
                <SignalConsumer signal={categoryOptionsSignal}>
                  {({ value: { loading, options } }) => (
                    <Controller
                      control={control}
                      name='category'
                      render={({ field }) => (
                        <SingleSelectField
                          {...field}
                          size='lg'
                          loading={loading}
                          options={options}
                          placeholder={t('category')}
                        />
                      )}
                    />
                  )}
                </SignalConsumer>
              </div>
              <div>
                <div className='flex flex-col gap-[--space-x3]'>
                  <span className='base-subhead text-[--foreground-default]'>{t('authors')}</span>
                  <div className='flex gap-[--space-x5]'>
                    <SignalConsumer signal={authorOptionsSignal}>
                      {({ value: { loading, options } }) => (
                        <Controller
                          control={control}
                          name='authors'
                          render={({ field }) => <AuthorPicker {...field} loading={loading} options={options} />}
                        />
                      )}
                    </SignalConsumer>
                  </div>
                </div>
              </div>
              <div className='flex flex-col gap-[--space-x3]'>
                <SignalConsumer signal={createLoadingSignal}>
                  {({ value }) => (
                    <Button onClick={handleSubmit(onSubmit)} loading={value} variant='primary-accent' size='lg'>
                      {t('next')}
                    </Button>
                  )}
                </SignalConsumer>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
