import { useSignal } from '@hooks'
import { Badge, FunctionButton } from '@new_components'
import { definitions } from '@schema'
import { courseApi } from '@src/modules/Course/api'
import { cn, errorToast } from '@src/utils'
import { useQueryClient } from '@tanstack/react-query'
import { getRouteApi } from '@tanstack/react-router'
import * as React from 'react'
import { toast } from 'sonner'
import { COURSE_STATUS } from './tabs'
import { teacherCoursesQuery } from '../../api'
import { useTranslation } from 'react-i18next'
import { CourseImagePlaceholder } from '@src/assets/images'
import { Refresh } from 'iconsax-react'
import { CreatedCourseCardActionsMenu } from './CreatedCourseCardActionsMenu'

type Props = {
  loading?: boolean
  course: definitions['CourseForTeacherInfoDTO'] | null
  bordered?: boolean
}

const route = getRouteApi('/authorizedLayout/teacherLayout/teacher/dashboard')

export default function CreatedCourseCard({ course, bordered }: Props) {
  const { t } = useTranslation()
  const [imageError, setImageError] = React.useState(false)
  const [isDuplicateRequestPending, setIsDuplicateRequestPending] = React.useState(false)
  const params = route.useParams()
  const queryClient = useQueryClient()
  const navigate = route.useNavigate()
  const isFetchingSignal = useSignal(false)
  const duplicateFinished = course?.duplicate_finished
  const isDuplicating = duplicateFinished === false || isDuplicateRequestPending
  const coverImageUrl = course?.cover_image?.original_url || course?.cover_image?.url
  const isPublished = course?.course_status?.value === COURSE_STATUS.PUBLISHED
  const isDraft = course?.course_status?.value === COURSE_STATUS.DRAFTS
  const isArchived = course?.course_status?.value === COURSE_STATUS.ARCHIVED

  React.useEffect(() => {
    setImageError(false)
  }, [course?.id, coverImageUrl])

  function onCourseClick() {
    if (!course?.id || isDuplicating) return
    isFetchingSignal.value = true

    courseApi('{id}', 'get', { pathParams: { id: course.id } })
      .then(({ data }) => {
        queryClient.setQueryData<typeof data>([courseApi.url, `${course.id}`], data)

        const to =
          data.type?.value === 'XAPI'
            ? data.file?.src
              ? '/course/create/$id/details'
              : '/course/create/upload/$id'
            : data.type?.value === 'BASIC'
            ? '/course/create/$id/details'
            : '/course/create/type/$id'

        navigate({ to, params: { id: `${data?.id || 0}` } })
      })
      .catch(errorToast)
      .finally(() => {
        isFetchingSignal.value = false
      })
  }

  function deleteCourse() {
    if (course?.id) {
      courseApi('{id}', 'delete', { pathParams: { id: course?.id } })
        .then(async () => {
          toast.success(t('courseSuccessfullyDeleted'), {
            position: 'top-right',
            richColors: true,
          })
          await queryClient.invalidateQueries({
            queryKey: teacherCoursesQuery(params as { filter: COURSE_STATUS }).queryKey,
          })
        })
        .catch((error) => {
          errorToast(error)
        })
    }
  }

  function duplicateCourse() {
    if (!course?.id || isDuplicating) return
    setIsDuplicateRequestPending(true)
    isFetchingSignal.value = true

    courseApi('duplicate/{id}', 'post', { pathParams: { id: course.id } })
      .then(async ({ data }) => {
        toast.success(t('courseSuccessfullyDuplicated'), {
          position: 'top-right',
          richColors: true,
        })

        await queryClient.invalidateQueries({
          queryKey: teacherCoursesQuery(params as { filter: COURSE_STATUS }).queryKey,
        })

        if (!data?.id) return
        queryClient.setQueryData<typeof data>([courseApi.url, `${data.id}`], data)
      })
      .catch(errorToast)
      .finally(() => {
        setIsDuplicateRequestPending(false)
        isFetchingSignal.value = false
      })
  }

  return (
    <article className='card flex flex-col overflow-hidden rounded-lg bg-[--background-surface-1] lg:flex-row lg:overflow-visible'>
      <div className='card__left shrink-0 overflow-hidden px-[--space-x2] pt-[--space-x2] lg:rounded-l-lg lg:py-[--space-x2] lg:pl-[--space-x2] lg:pr-0'>
        <div
          className={cn(
            'thumbnail min-h-[240px] w-full overflow-hidden rounded bg-[--neutral-container-default]',
            'lg:aspect-auto lg:h-[122px] lg:min-h-0 lg:min-w-[152px] lg:max-w-[152px]',
            isDuplicating && 'opacity-40',
          )}
        >
          <img
            className='h-full w-full object-cover'
            src={imageError || !coverImageUrl ? CourseImagePlaceholder : coverImageUrl}
            alt='Course thumbnail'
            onError={() => setImageError(true)}
          />
        </div>
      </div>
      <div className={cn('card__middle flex-1', bordered && 'border-y-2 border-[--border-muted]')}>
        <div className='flex h-full flex-col justify-between gap-[--space-x5] p-[--space-x4] lg:items-start'>
          <div className='flex flex-col items-start gap-[--space-x2]'>
            <h3 className='base-title-3 line-clamp-2 text-[--foreground-default]'>
              {course?.title || 'Untitled Course'}
            </h3>
            {isDuplicating ? (
              <div className='flex flex-wrap gap-[--space-x2] lg:items-center'>
                <Badge
                  variant='secondary-neutral'
                  size='xs'
                  leftContent={<Refresh className='animate-spin text-[--foreground-muted]' />}
                >
                  {t('duplicating')}
                </Badge>
                <p className='base-caption-1 text-[--foreground-default]'>{t('courseDuplicationInProgress')}</p>
              </div>
            ) : (
              course?.course_status && (
                <Badge
                  variant={
                    isPublished
                      ? 'secondary-success'
                      : isDraft
                      ? 'secondary-neutral'
                      : isArchived
                      ? 'primary-neutral'
                      : 'secondary-neutral'
                  }
                  size='xs'
                >
                  {course.course_status.label}
                </Badge>
              )
            )}
          </div>
          <div className='flex items-center justify-between gap-[--space-x4]'>
            <div className='actions flex grow flex-wrap justify-start gap-[--space-x5]'>
              <FunctionButton onClick={onCourseClick} variant='primary' disabled={isDuplicating}>
                {t('edit')}
              </FunctionButton>
            </div>
            <div className='flex shrink-0 lg:hidden'>
              <CreatedCourseCardActionsMenu
                isDuplicating={isDuplicating}
                onDuplicate={duplicateCourse}
                onDelete={deleteCourse}
              />
            </div>
          </div>
        </div>
      </div>
      <div
        className={cn(
          'card__right hidden shrink-0 lg:flex',
          bordered && 'rounded-r-lg border-y-2 border-r-2 border-[--border-muted]',
        )}
      >
        <div className='flex flex-col items-start p-[--space-x2]'>
          <CreatedCourseCardActionsMenu
            isDuplicating={isDuplicating}
            onDuplicate={duplicateCourse}
            onDelete={deleteCourse}
          />
        </div>
      </div>
    </article>
  )
}
