import {
  Progress,
  Button,
  Link,
  DropdownMenu,
  DropdownMenuTrigger,
  ButtonIcon,
  DropdownMenuContent,
  DropdownMenuItem,
  Separator,
  Loader,
} from '@new_components'
import { definitions } from '@schema'
import { COURSE_LEARN } from '@modules/CourseLearn/routes'
import { CourseImagePlaceholder } from '@src/assets/images'
import { cn } from '@src/utils'
import { useTranslation } from 'react-i18next'
import { Check, EllipsisVertical } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useNavigate } from '@tanstack/react-router'

type Props = {
  bordered?: boolean
  loading: boolean
  course: definitions['CourseForStudentInfoDTO'] | null
}

export function CourseCardStudy({ bordered, loading, course }: Props) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [imageError, setImageError] = useState(false)
  const coverImageUrl = course?.cover_image?.url
  const courseId = `${course?.id ?? ''}`
  const isCompleted = course?.status === 'COMPLETED'
  const isNotEnrolled = course?.status === 'NOT_ENROLLED'

  useEffect(() => {
    setImageError(false)
  }, [course?.id, coverImageUrl])

  const handleActionClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()

    if (!course?.id) return

    if (isNotEnrolled) {
      navigate({ to: '/course-overview/$id', params: { id: courseId } })
      return
    }

    navigate({ to: COURSE_LEARN, params: { id: courseId } })
  }

  const stopCardNavigation = (e: React.SyntheticEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const cardContent = (
    <article
      className={cn(
        'relative flex min-h-[140px] flex-col gap-[--space-x4] rounded-xl border-2 border-transparent bg-[--background-surface-1] p-[--space-x4] lg:min-h-[156px] lg:flex-row',
        bordered && 'border-[--border-muted]',
      )}
    >
      {loading ? (
        <Loader className='w-full' size='md' variant='primary' />
      ) : (
        <>
          <div className='card-left flex min-w-0 flex-grow gap-[--space-x3] lg:gap-[--space-x4]'>
            <div className='thumbnail size-[60px] shrink-0 overflow-hidden rounded bg-[--neutral-container-default] lg:h-[120px] lg:w-[150px]'>
              {imageError || !coverImageUrl ? (
                <img className='h-full w-full object-cover' src={CourseImagePlaceholder} alt='Course thumbnail' />
              ) : (
                <img
                  className='h-full w-full object-cover'
                  src={coverImageUrl}
                  alt='Course thumbnail'
                  onError={() => setImageError(true)}
                />
              )}
            </div>
            <div className='info flex min-w-0 flex-grow flex-col justify-start gap-[--space-x3] lg:justify-between lg:gap-[--space-x4]'>
              <div className='flex flex-col items-start gap-[--space-0-5]'>
                <span className='base-caption-3 hidden text-[--foreground-muted] lg:block'>
                  {course?.category?.title || ''}
                </span>
                <h3
                  className='base-headline-2 line-clamp-1 text-[--foreground-default] lg:line-clamp-2'
                  style={{ wordBreak: 'break-word' }}
                >
                  {course?.title || ''}
                </h3>
              </div>

              <div className='w-full lg:mt-auto'>
                <div className='flex flex-col gap-[--space-x1-5] lg:gap-[--space-x2-5]'>
                  <div
                    className={cn(
                      'base-subhead flex items-center justify-between gap-[--space-x2]',
                      course?.status === 'COMPLETED' ? 'text-[--success-default]' : 'text-[--foreground-default]',
                    )}
                  >
                    {course?.status === 'COMPLETED' ? (
                      <>
                        <span>
                          {course?.overall_progress_str} {t('completed')}
                        </span>
                        <Check size={16} />
                      </>
                    ) : (
                      <span>
                        {course?.overall_progress_str} {t('complete')}
                      </span>
                    )}
                  </div>
                  <Progress value={course?.overall_progress || 0} />
                </div>
              </div>
            </div>
          </div>

          <div className='mobile__btns block lg:hidden'>
            <Button
              block
              variant={isCompleted ? 'outline-success' : isNotEnrolled ? 'primary-accent' : 'outline-accent'}
              onClick={handleActionClick}
            >
              {isNotEnrolled ? t('startCourse') : t('continue')}
            </Button>
          </div>

          <div className='hidden shrink-0 px-[--space-x2] lg:block'>
            <Separator orientation='vertical' />
          </div>

          <div className='card-right hidden w-full max-w-[280px] shrink-0 flex-col lg:flex'>
            <div
              className={cn(
                'flex justify-between gap-[--space-0-5]',
                course?.status === 'COMPLETED' ? 'items-center' : 'items-start',
              )}
            >
              {course?.status === 'COMPLETED' ? (
                <span className='base-footnote inline-block text-[--foreground-default]'>
                  {t('course')} - {course.overall_progress_str} {t('complete')}
                </span>
              ) : (
                <div className='next-step-info flex flex-1 flex-col gap-[--space-0-5]'>
                  <span className='base-caption-3-caps text-[--foreground-muted]'>{t('next')}</span>
                  <h4 className='base-footnote text-[--foreground-default]'>{course?.active_step_title}</h4>
                  <span className='base-caption-3-caps text-[--foreground-muted]'>{t('step')}</span>
                </div>
              )}

              <div className='inline-flex items-center justify-center'>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <ButtonIcon
                      size='sm'
                      variant='ghost-neutral'
                      icon={<EllipsisVertical />}
                      onClick={stopCardNavigation}
                      onPointerDown={stopCardNavigation}
                      disabled
                    />
                  </DropdownMenuTrigger>
                  {/*<DropdownMenuContent
                    className='min-w-[120px]'
                    side='bottom'
                    align='end'
                    onClick={stopCardNavigation}
                    onPointerDown={stopCardNavigation}
                  >
                    <DropdownMenuItem onClick={stopCardNavigation} onSelect={stopCardNavigationNative}>
                      Action #1
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={stopCardNavigation} onSelect={stopCardNavigationNative}>
                      Action #2
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={stopCardNavigation} onSelect={stopCardNavigationNative}>
                      Action #3
                    </DropdownMenuItem>
                  </DropdownMenuContent>*/}
                </DropdownMenu>
              </div>
            </div>

            <div className='mt-auto'>
              <Button
                block
                variant={isCompleted ? 'outline-success' : isNotEnrolled ? 'primary-accent' : 'outline-accent'}
                onClick={handleActionClick}
              >
                {isNotEnrolled ? t('startCourse') : t('continue')}
              </Button>
            </div>
          </div>
        </>
      )}
    </article>
  )

  if (loading || !course?.id) {
    return cardContent
  }

  return (
    <Link
      preload={false}
      className='focus-soft block rounded-xl'
      to='/learner/course-details/$id'
      params={{ id: courseId }}
    >
      {cardContent}
    </Link>
  )
}
