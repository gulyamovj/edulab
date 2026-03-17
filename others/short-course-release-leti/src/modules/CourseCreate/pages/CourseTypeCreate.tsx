import { useSignal } from '@hooks'
import { SignalConsumer } from '@src/components'
import { courseApi, courseInfoQuery } from '@src/modules/Course/api'
import {
  BlankButton,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  Link,
} from '@src/new_components'
import { cn } from '@src/utils'
import { useQueryClient } from '@tanstack/react-query'
import { getRouteApi } from '@tanstack/react-router'
import { Import, Layer } from 'iconsax-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'

// CHANGED: Updated route path to reflect new PublicLayout hierarchy
const route = getRouteApi('/authorizedLayout/teacherLayout/course/create/type/$id')

export function CourseTypeCreate() {
  const { t } = useTranslation()
  const { id } = route.useParams()
  const data = route.useLoaderData()
  const queryClient = useQueryClient()
  const loadingSignal = useSignal(false)
  const navigate = route.useNavigate()
  const [type, setType] = useState<'BASIC' | 'XAPI' | null>('BASIC')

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
                    <BreadcrumbLink to='/course/create/info/$id' from='/course/create/type/$id' params={{ id }}>
                      {t('courseCreation')}
                    </BreadcrumbLink>
                  </BreadcrumbItem>

                  <BreadcrumbItem>
                    <BreadcrumbPage> {t('courseType')}</BreadcrumbPage>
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
              <h2 className='base-headline-1 text-[--foreground-default]'>{t('chooseType')}</h2>
            </div>

            <div className='flex gap-[--space-x3]'>
              <BlankButton className='group flex-1' onClick={() => setType('BASIC')}>
                <div
                  className={cn(
                    'flex h-full min-h-[185px] flex-col items-center justify-center rounded-lg border-2 border-[--border-muted] p-[--space-x5] text-center transition-colors',
                    'group-disabled:cursor-not-allowed group-disabled:border-[--background-disabled] group-disabled:text-[--foreground-disabled]',
                    type === 'BASIC' && 'border-[--accent-muted]',
                  )}
                >
                  <div className='flex flex-col items-center justify-center gap-[--space-x2]'>
                    <span className='icon text-[--foreground-default] group-disabled:text-[--foreground-disabled] [&_svg]:size-[--size-32]'>
                      <Layer variant='Bold' />
                    </span>

                    <h3 className='base-headline-2 text-[--foreground-default] group-disabled:text-[--foreground-disabled]'>
                      {t('customCourse')}
                    </h3>

                    <p className='base-footnote text-[--foreground-soft] group-disabled:text-[--foreground-disabled]'>
                      {t('buildCourseFromScratch')}
                    </p>
                  </div>
                </div>
              </BlankButton>

              <BlankButton disabled className='group flex-1' onClick={() => setType('XAPI')}>
                <div
                  className={cn(
                    'flex h-full min-h-[185px] flex-col items-center justify-center rounded-lg border-2 border-[--border-muted] p-[--space-x5] text-center transition-colors',
                    'group-disabled:cursor-not-allowed group-disabled:border-[--background-disabled] group-disabled:!text-[--foreground-disabled]',
                    type === 'XAPI' && 'border-[--accent-muted]',
                  )}
                >
                  <div className='flex flex-col items-center justify-center gap-[--space-x2]'>
                    <span className='icon text-[--foreground-default] group-disabled:text-[--foreground-disabled] [&_svg]:size-[--size-32]'>
                      <Import variant='Bold' />
                    </span>

                    <h3 className='base-headline-2 text-[--foreground-default] group-disabled:text-[--foreground-disabled]'>
                      {t('importXapi')}
                    </h3>

                    <p className='base-footnote text-[--foreground-soft] group-disabled:text-[--foreground-disabled]'>
                      Upload an existing course using an xAPI package.
                    </p>
                  </div>
                </div>
              </BlankButton>
            </div>

            <div className='flex gap-[--space-x3]'>
              <Button className='flex-1' variant='secondary-neutral' size='lg' asChild>
                <Link to='/course/create/info/$id' params={{ id }}>
                  Back
                </Link>
              </Button>

              <SignalConsumer signal={loadingSignal}>
                {({ value: loading }) => (
                  <Button
                    className='flex-1'
                    variant='primary-accent'
                    size='lg'
                    loading={loading}
                    disabled={!type || !data}
                    onClick={async () => {
                      loadingSignal.value = true
                      try {
                        const response = await courseApi('', 'post', {
                          data: {
                            author_ids: data?.authors?.map((item) => item.user_id),
                            title: data?.title,
                            category_id: data?.category?.id,
                            id: data?.id,
                            type,
                          },
                        })

                        const courseId = `${response?.data?.id ?? data?.id ?? id}`

                        await queryClient.invalidateQueries({
                          queryKey: courseInfoQuery({ id: courseId }).queryKey,
                        })
                        await queryClient.fetchQuery(courseInfoQuery({ id: courseId, staleTime: 0 }))

                        if (type === 'XAPI' && response?.data?.id) {
                          navigate({
                            to: '/course/create/upload/$id',
                          })
                          return
                        }

                        if (response?.data?.id) {
                          navigate({
                            to: '/course/create/$id/details',
                          })
                        }
                      } catch (error) {
                        toast.error(error?.data?.message || t('error'), {
                          position: 'top-right',
                          richColors: true,
                        })
                      } finally {
                        loadingSignal.value = false
                      }
                    }}
                  >
                    Next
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
