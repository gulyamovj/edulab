import { definitions } from '@schema'
import { Excel } from '@src/assets/icons'
import { AvatarText, Badge, Button, Progress, Skeleton } from '@new_components'
import { pathOr } from 'ramda'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { analyticsApi } from '../panels/Analytics/api'
import { useSignal } from '@hooks'
import { Data, defaultRequestValue } from '@helpers/httpClient'
import { changeSignalStatus } from '@helpers/changeSignalStatus'
import { SignalConsumer } from '@src/components'
import { exportApi } from '@src/modules/ExcelReport/api'
import { toast } from 'sonner'
import { CourseImagePlaceholder } from '@src/assets/images'

const infoCardData = [
  { id: 1, title: 'Activity', value: '40 hours per month' },
  { id: 2, title: 'Tasks completed', value: '2450' },
  { id: 3, title: 'Average Score', value: '4.5/5' },
  { id: 4, title: 'Task time', value: '9 days' },
]

type Props = {
  state: boolean
  item: definitions['EnrollmentListInfoDTO'] | null
}

export default function LearnerInfo({ state, item }: Props) {
  const { t } = useTranslation()
  const [canShowAll, setCanShowAll] = useState(false)
  const analyticsDataSignal = useSignal<Data<definitions['LearningAnalyticsInfoDTO'][] | null>>(defaultRequestValue)
  const reportLoadingSignal = useSignal(false)

  useEffect(() => {
    if (state && item?.student) {
      changeSignalStatus(analyticsDataSignal, 'loading')
      analyticsApi('', 'get', { params: { student_id: item.student.id } })
        .then(({ data }) => {
          changeSignalStatus(analyticsDataSignal, 'idle', { data })
        })
        .catch((error) => {
          changeSignalStatus(analyticsDataSignal, 'idle', { error })
        })
    }
    !state && setCanShowAll(false)
  }, [state])

  return (
    <div className='flex h-[calc(100vh-49px)] flex-col gap-[--space-x6] overflow-auto p-[--space-x4]'>
      <div className='flex flex-wrap items-start justify-between gap-[--space-x4]'>
        <AvatarText
          direction='vertical'
          size='lg'
          name={`${pathOr('', ['student', 'lastname'], item)} ${pathOr('', ['student', 'firstname'], item)}`}
          subtitle={pathOr('', ['student', 'position'], item)}
          avatarProps={{ size: 'xl', src: item?.student?.profile_pic?.original_url }}
        />
        <div className='flex items-center gap-[--space-x2]'>
          <SignalConsumer signal={reportLoadingSignal}>
            {({ value: isLoading }) => (
              <Button
                loading={isLoading}
                onClick={() => {
                  reportLoadingSignal.value = true
                  exportApi('', 'post', {
                    data: {
                      student_id: item?.student?.id,
                      course: item?.course?.id,
                      status: item?.status?.value,
                      type: 'ENROLLMENT_BY_STUDENT',
                    },
                  })
                    .then(({ data }) => {
                      data
                      if (data.url) {
                        const link = document.createElement('a')
                        link.href = data.url
                        link.target = '_blank'
                        link.click()
                      }
                    })
                    .catch((error) => {
                      toast.error(error?.message || error?.data?.message || 'Error', {
                        position: 'top-right',
                        richColors: true,
                      })
                    })
                    .finally(() => {
                      reportLoadingSignal.value = false
                    })
                }}
                leftContent={<Excel />}
                variant='outline-neutral'
              >
                {t('export')}
              </Button>
            )}
          </SignalConsumer>
        </div>
      </div>
      <div className='grid grid-cols-2 gap-[--space-1]'>
        {infoCardData.map((card) => (
          <div
            key={card.id}
            className='col-span-1 flex flex-col gap-[--space-x2] rounded-md border border-transparent bg-[--neutral-container-soft] p-[--space-x2]'
          >
            <span className='base-caption-1 text-[--foreground-soft]'>{card.title}</span>
            <span className='base-headline-2 line-clamp-1 text-[--foreground-default]'>{card.value}</span>
          </div>
        ))}
      </div>
      <div className='flex flex-col gap-[--space-x3]'>
        <h2 className='base-title-3 text-[--foreground-default]'>{t('courses')}</h2>
        <div className='flex flex-col gap-[--space-x1-5]'>
          <SignalConsumer signal={analyticsDataSignal}>
            {({ value: { data, isFetching, isLoading } }) => {
              return isLoading || isFetching ? (
                <>
                  <Skeleton loading className='h-[96px] w-full' />
                  <Skeleton loading className='h-[96px] w-full' />
                  <Skeleton loading className='h-[96px] w-full' />
                </>
              ) : (
                <>
                  {(!canShowAll && (data?.length || 0) > 3 ? data?.slice(0, 3) : data)?.map((course) => (
                    <div
                      key={course.id}
                      className='flex flex-col gap-[--space-x3] rounded-lg border border-[--border-muted] p-[--space-x2]'
                    >
                      <div className='top flex items-center justify-between gap-[--space-x2]'>
                        <div className='flex gap-[--space-x2]'>
                          <div className='h-[34px] w-[--size-56] shrink-0 overflow-hidden rounded bg-[--neutral-container-default]'>
                            <img
                              className='h-full w-full object-cover'
                              src={course.cover_image?.original_url || CourseImagePlaceholder}
                              alt='Course thumbnail'
                              onError={(e) => {
                                e.currentTarget.src = CourseImagePlaceholder
                              }}
                            />
                          </div>
                          <div className='flex flex-col items-start gap-[--space-0-5]'>
                            <h3 className='base-paragraph-2 line-clamp-1 text-[--foreground-default]'>
                              {course.title}
                            </h3>
                            <span className='base-caption-3 text-[--foreground-muted]'>{course.category}</span>
                          </div>
                        </div>
                        <div className='flex w-full max-w-[90px] shrink-0 flex-col gap-[--space-x2]'>
                          <span className='base-footnote text-[--foreground-soft]'>
                            {course.progress || 0}% complete
                          </span>
                          <Progress value={course.progress || 0} />
                        </div>
                      </div>
                      <div className='bottom grid grid-cols-3 gap-[--space-1]'>
                        <div className='col-span-1 flex h-[--size-32] items-center justify-between gap-[--space-x2] rounded border border-transparent bg-[--neutral-container-soft] px-[--space-x2]'>
                          <span className='base-caption-1 text-[--foreground-soft]'>{t('score')}</span>
                          <span className='base-caption-1 text-[--foreground-default]'>{course.score}</span>
                        </div>
                        <div className='col-span-1 flex h-[--size-32] items-center justify-between gap-[--space-x2] rounded border border-transparent bg-[--neutral-container-soft] px-[--space-x2]'>
                          <span className='base-caption-1 text-[--foreground-soft]'>{t('activity')}</span>
                          <span className='base-caption-1 text-[--foreground-default]'>{course.activity_time}</span>
                        </div>
                        <div className='col-span-1 flex h-[--size-32] items-center justify-between gap-[--space-x2] rounded border border-transparent bg-[--neutral-container-soft] px-[--space-x2]'>
                          <span className='base-caption-1 text-[--foreground-soft]'>{t('status')}</span>
                          <Badge
                            size='xs'
                            variant={
                              (course.status?.value as string) === 'ACTIVE'
                                ? 'secondary-accent'
                                : (course.status?.value as string) === 'NOT_STARTED'
                                ? 'secondary-error'
                                : (course.status?.value as string) === 'FINISHED'
                                ? 'secondary-success'
                                : 'secondary-neutral'
                            }
                          >
                            {course.status?.label}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                  <div className='pt-[--space-x2-5]'>
                    {!canShowAll && (data?.length || 0) > 3 ? (
                      <Button
                        variant='outline-neutral'
                        block
                        onClick={() => {
                          setCanShowAll(true)
                        }}
                      >
                        {t('showMore')}
                      </Button>
                    ) : null}
                  </div>
                </>
              )
            }}
          </SignalConsumer>
        </div>
      </div>
    </div>
  )
}
