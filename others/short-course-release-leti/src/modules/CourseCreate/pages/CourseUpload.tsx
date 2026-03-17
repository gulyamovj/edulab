import { useSignal } from '@hooks'
import { SignalConsumer } from '@src/components'
import { courseApi } from '@src/modules/Course/api'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  FileType,
  FileUpload,
  Link,
} from '@src/new_components'
import { getRouteApi } from '@tanstack/react-router'
import { pathOr } from 'ramda'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'

// CHANGED: Updated route path to reflect new PublicLayout hierarchy
const route = getRouteApi('/authorizedLayout/teacherLayout/course/create/upload/$id')

export function CourseUpload() {
  const { t } = useTranslation()
  const [files, setFiles] = useState<FileType[]>([])
  const { id } = route.useParams()
  const navigate = route.useNavigate()
  const activeCourse = route.useLoaderData()
  const loadingSignal = useSignal(false)

  function onCreate() {
    if (activeCourse) {
      loadingSignal.value = true
      courseApi('', 'post', {
        data: {
          id,
          author_ids: activeCourse.authors?.map((item) => item.user_id),
          title: activeCourse.title,
          category_id: activeCourse.category?.id,
          type: activeCourse.type?.value,
          file_src: files[0].src,
        },
      })
        .then(() => {
          navigate({ to: '/course/create/$id/details', params: { id } })
        })
        .catch((error) => {
          toast.error(pathOr('Error', ['data', 'message'], error), {
            position: 'top-right',
            richColors: true,
          })
        })
        .finally(() => {
          loadingSignal.value = false
        })
    }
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
                    <BreadcrumbLink to='/course/create/info/$id' params={{ id }}>
                      {t('courseCreation')}
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbItem>
                    <BreadcrumbLink to='/course/create/type/$id' params={{ id }}>
                      {t('courseType')}
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbItem>
                    <BreadcrumbPage>{t('courseMaterials')}</BreadcrumbPage>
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
      <div className='pb-[--space-x5] pt-[--space-x2]'>
        <div className='container-600'>
          <div className='flex flex-col gap-[--space-x5] rounded-2xl bg-[--background-surface-1] p-[--space-x4]'>
            <div className='flex flex-col gap-[--space-x2]'>
              <h2 className='base-headline-1 text-[--foreground-default]'>Import xAPI course</h2>
            </div>
            <div className='flex gap-[--space-x3]'>
              <FileUpload
                single
                dropzoneProps={{
                  accept: {
                    'application/zip': ['.zip'],
                    'application/x-rar-compressed': ['.rar'],
                  },
                }}
                value={files}
                onChange={setFiles}
              />
            </div>
            <div className='flex gap-[--space-x3]'>
              <Button className='flex-1' variant='secondary-neutral' size='lg' asChild>
                <Link to='/course/create/type/$id' params={{ id }}>
                  Back
                </Link>
              </Button>
              <SignalConsumer signal={loadingSignal}>
                {({ value: loading }) => (
                  <Button
                    className='flex-1'
                    loading={loading}
                    variant='primary-accent'
                    size='lg'
                    disabled={!files?.length}
                    onClick={onCreate}
                  >
                    {t('create')}
                  </Button>
                )}
              </SignalConsumer>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
