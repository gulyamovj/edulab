import { CourseCreateCtx } from '@/layouts/Root/layouts/Authorized/layouts/Teacher/layouts/CourseCreate/pages/CreatedCourseLayoutPage'
import { courseApi, courseInfoQuery } from '@/modules/Course/api'
import { Badge, Button, Tooltip, TooltipContent, TooltipTrigger } from '@src/new_components'
import { cn, queryClient } from '@src/utils'
import { useMutation } from '@tanstack/react-query'
import { getRouteApi, Link, useLocation } from '@tanstack/react-router'
import { pathOr } from 'ramda'
import { useContext } from 'react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { useFormContext } from 'react-hook-form'
import { CourseCreateFormType } from '../constants/type'
import { transformCourseDataForAPI } from '../utils/transformCourseData'

// CHANGED: Updated route path to reflect new PublicLayout hierarchy
const route = getRouteApi('/authorizedLayout/teacherLayout/course/create/$id')

export function CourseCreationSidebar() {
  const { t } = useTranslation()
  const { id } = route.useParams()
  const { courseInfoData } = useContext(CourseCreateCtx)
  const { getValues } = useFormContext<CourseCreateFormType>()
  const pathname = useLocation({
    select: (location) => location.pathname,
  })

  const courseType = courseInfoData?.type?.value || 'BASIC'

  const { mutateAsync: publishAction, isPending: publishLoading } = useMutation({
    mutationKey: [courseApi.url, id],
    mutationFn: () =>
      courseApi('publish', 'put', {
        data: {
          id,
          publish: !courseInfoData?.published,
        },
      }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: courseInfoQuery({ id }).queryKey,
      })
      toast.success(courseInfoData?.published ? t('courseUnpublishedSuccessfully') : t('coursePublishedSuccessfully'), {
        position: 'top-right',
        richColors: true,
      })
    },
    onError: (error) => {
      toast.error(pathOr(t('error'), ['data', 'message'], error), {
        position: 'top-right',
        richColors: true,
      })
    },
  })

  const saveBeforePublish = async () => {
    const formData = getValues()

    await courseApi('details', 'post', {
      data: transformCourseDataForAPI(formData, id),
    })

    await queryClient.invalidateQueries({
      queryKey: courseInfoQuery({ id }).queryKey,
    })
  }

  const handlePublish = async () => {
    if (!courseInfoData?.published) {
      try {
        await saveBeforePublish()
      } catch (error) {
        toast.error(pathOr(t('error'), ['message'], error), {
          position: 'top-right',
          richColors: true,
        })
        return
      }
    }

    await publishAction()
  }

  const completed = Object.values(courseInfoData?.structure || {}).filter(Boolean).length
  const total = Object.keys(courseInfoData?.structure || {}).length

  const navActiveClass = 'border-[--accent-default] bg-[--neutral-container-soft] text-[--accent-default]'

  return (
    <div className='sidebar relative flex h-full w-[--sidebar-width] flex-col border-r border-[--border-muted] bg-[--neutral-container-soft]'>
      <div className='sticky-top sidebar__wrapper top-[--header-height]'>
        <div className='sidebar__header'>
          <div className='flex flex-col items-start gap-[--space-x2] p-[--space-x5] pl-[--space-x8]'>
            <h2 className='base-title-1 text-[--foreground-default]'>{courseInfoData?.title || ''}</h2>
            <Badge size='sm' variant={courseInfoData?.published ? 'secondary-success' : 'secondary-neutral'}>
              {courseInfoData?.published ? t('published') : courseInfoData?.is_archived ? t('archived') : t('draft')}
            </Badge>
          </div>
        </div>

        <div className='sidebar__content flex flex-col'>
          <div className='flex flex-col gap-[--space-x2] p-[--space-x5] pl-[--space-x8]'>
            <div className='flex flex-col gap-[--space-x2-5] pb-[--space-x3]'>
              <span className='base-caption-3-caps line-clamp-2 text-[--foreground-soft]'>{t('courseReadiness')}</span>

              <div className='flex cursor-pointer justify-between gap-[--space-x2] text-[--foreground-soft] transition-colors hover:text-[--accent-default]'>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className='flex w-full justify-between gap-[--space-x2]'>
                      <span className='base-paragraph-1 line-clamp-2 text-left'>{t('structureAndContent')}</span>
                      <span className='base-headline-2 line-clamp-2'>{`${completed}/${total}`}</span>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent side='right' align='start'>
                    <div className='w-full max-w-60 overflow-hidden rounded-md border border-[--border-muted] bg-[--background-surface-1] p-[--space-x3]'>
                      <div className='flex flex-col items-start justify-center gap-[--space-1]'>
                        <h2 className='base-headline-2 line-clamp-2 text-[--foreground-default]'>
                          {t('structureAndContent')}
                        </h2>

                        <div className='flex flex-col gap-[--space-1]'>
                          {courseInfoData?.structure && Object.keys(courseInfoData?.structure).length > 0 ? (
                            Object.entries(courseInfoData?.structure).map(([key, value]) => (
                              <div key={key} className='flex items-center gap-[--space-x2]'>
                                {value ? <span>✅</span> : <span>❌</span>}
                                <span className='base-paragraph-1 line-clamp-2 text-[--foreground-soft]'>{key}</span>
                              </div>
                            ))
                          ) : (
                            <div className='flex items-center gap-[--space-x2]'>
                              <span className='base-paragraph-1 line-clamp-2 text-[--foreground-soft]'>
                                {t('noStructureDefined')}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </TooltipContent>
                </Tooltip>
              </div>
            </div>

            <div className='flex flex-col gap-[--space-x2]'>
              {/* <Button
                variant={'primary-accent'}
                size='lg'
                disabled={!data?.can_publish && !data?.published}
                onClick={() => publishAction()}
              >
                Publish changes
              </Button> */}
              <Button
                variant={courseInfoData?.published ? 'secondary-warning' : 'primary-accent'}
                size='lg'
                loading={publishLoading}
                disabled={(!courseInfoData?.can_publish && !courseInfoData?.published) || publishLoading}
                onClick={handlePublish}
              >
                {courseInfoData?.published ? t('unpublishCourse') : t('publishCourse')}
              </Button>
            </div>
          </div>

          <nav className='flex flex-col gap-[--space-1] py-[--space-x5]'>
            <Link
              className={cn(
                'base-title-3 -mr-px flex border-r-2 border-transparent bg-transparent p-[--space-x2] pl-[--space-x10] text-[--foreground-default] transition-colors hover:bg-[--neutral-container-soft] hover:text-[--accent-default]',
                pathname.includes('/details') && navActiveClass,
              )}
              to='/course/create/$id/details'
              params={{ id }}
            >
              {t('courseInformation')}
            </Link>

            <Link
              className={cn(
                'base-title-3 -mr-px flex border-r-2 border-transparent bg-transparent p-[--space-x2] pl-[--space-x10] text-[--foreground-default] transition-colors hover:bg-[--neutral-container-soft] hover:text-[--accent-default]',
                (pathname.includes('/curriculum') || pathname.includes('/content')) && navActiveClass,
              )}
              to={courseType === 'BASIC' ? '/course/create/$id/curriculum' : '/course/create/$id/content'}
              params={{ id }}
            >
              {t('curriculum')}
            </Link>
          </nav>
        </div>

        <div className='sidebar__footer'></div>
      </div>
    </div>
  )
}
