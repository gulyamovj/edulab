import { definitions } from '@schema'
import {
  AvatarText,
  Button,
  Calendar as AppCalendar,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Progress,
  Tabs,
  TabsContent,
} from '@new_components'
import { useContext, useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Calendar as CalendarIcon } from 'iconsax-react'
import { DateRange } from 'react-day-picker'
import { addHours, format } from 'date-fns'
import { formatActivityTime, formatDaysLeft, formatPhoneNumber } from '@/helpers'
import { courseContentQuery, enrollmentApi } from '@/modules/Enrollment/api'
import { toast } from 'sonner'
import { AdminPanelCtx } from '@/modules/Admin/contexts/AdminPanelCtx'
import EditCourseProgress from './EditCourseProgress'
import { useQuery } from '@tanstack/react-query'
import { CourseImagePlaceholder } from '@src/assets/images'

type Props = {
  state: boolean
  item: definitions['EnrollmentListInfoDTO'] | null
}

export default function LearnerInfo({ state, item }: Props) {
  const { t } = useTranslation()
  const { fetchEnrollmentList } = useContext(AdminPanelCtx)
  const enrollmentId = `${item?.id || ''}`
  const { data: courseContentData, refetch: refetchCourseContent, isLoading: isCourseContentLoading } = useQuery(
    courseContentQuery({ id: enrollmentId, enabled: state && !!item?.id }),
  )
  const [isDatePopoverOpen, setIsDatePopoverOpen] = useState(false)
  const [dateRange, setDateRange] = useState<DateRange | undefined>()
  const [draftDateRange, setDraftDateRange] = useState<DateRange | undefined>()
  const [isSavingDateRange, setIsSavingDateRange] = useState(false)
  const [currentTab, setCurrentTab] = useState('course-overview')
  const learner = courseContentData ?? item

  const infoCardData = useMemo(
    () => [
      { id: 1, title: t('daysLeft'), value: formatDaysLeft(learner?.days_left) },
      { id: 2, title: t('lastActivity'), value: formatActivityTime(learner?.last_activity) },
    ],
    [learner?.days_left, learner?.last_activity, t],
  )

  const progressPercent = useMemo(() => {
    if (typeof learner?.overall_progress === 'number') return Math.min(100, Math.max(0, learner.overall_progress))

    const parsed = Number((learner?.overall_progress_str ?? '').replace(/[^\d.]/g, ''))
    if (Number.isFinite(parsed)) return Math.min(100, Math.max(0, parsed))

    return 0
  }, [learner?.overall_progress, learner?.overall_progress_str])

  const progressLabel = learner?.overall_progress_str || `${progressPercent}%`

  useEffect(() => {
    const READ_TIME_OFFSET_HOURS = 5

    const toDate = (value?: number) => {
      if (!value) return undefined
      const timestamp = value < 1_000_000_000_000 ? value * 1000 : value
      const date = addHours(new Date(timestamp), READ_TIME_OFFSET_HOURS)
      return Number.isNaN(date.getTime()) ? undefined : date
    }

    const from = toDate(learner?.valid_from)
    const to = toDate(learner?.valid_until)

    if (from && to) {
      const initialRange = { from, to }
      setDateRange(initialRange)
      setDraftDateRange(initialRange)
      return
    }

    setDateRange(undefined)
    setDraftDateRange(undefined)
  }, [learner?.id, learner?.valid_from, learner?.valid_until])

  const handleSaveDateRange = async () => {
    if (!item?.id || !draftDateRange?.from || !draftDateRange?.to || isSavingDateRange) return

    setIsSavingDateRange(true)
    try {
      await enrollmentApi('course-info/change-validation-date', 'put', {
        data: {
          id: item.id,
          valid_from: draftDateRange.from,
          valid_until: draftDateRange.to,
        },
      })
      setDateRange(draftDateRange)
      setIsDatePopoverOpen(false)
      await fetchEnrollmentList?.({})
      await refetchCourseContent()
      toast.success(t('savedSuccessfully'), { richColors: true, position: 'bottom-right' })
    } catch (error: unknown) {
      const apiError = error as { data?: { message?: string } } | undefined
      toast.error(apiError?.data?.message || t('somethingWentWrong'), { richColors: true, position: 'bottom-right' })
    } finally {
      setIsSavingDateRange(false)
    }
  }

  function handleTabChange(value: string) {
    setCurrentTab(value)
  }

  return (
    <Tabs defaultValue='course-overview' value={currentTab} className='flex min-h-0 flex-1 flex-col'>
      <TabsContent value='course-overview'>
        <div className='flex h-[calc(100vh-49px)] flex-col gap-[--space-x6] overflow-auto p-[--space-x4]'>
          <div className='flex flex-wrap items-start justify-between gap-[--space-x4]'>
            <AvatarText
              direction='vertical'
              size='lg'
              name={`${learner?.student?.lastname ?? ''} ${learner?.student?.firstname ?? ''}`}
              subtitle={learner?.student?.phone ? formatPhoneNumber(learner.student.phone) : ''}
              avatarProps={{ size: 'xl', src: learner?.student?.profile_pic?.original_url }}
            />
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
            <h3 className='base-title-3 text-[--foreground-default]'>{t('course')}</h3>
            <div className='course__card flex flex-col gap-[--space-x3] rounded-lg border-2 border-[--border-muted] p-[--space-x2-5]'>
              <div className='course__card-top flex flex-row gap-[--space-x2]'>
                <div className='cover__image size-[56px] shrink-0 rounded-sm bg-[--background-surface-4]'>
                  <img
                    className='h-full w-full object-cover'
                    src={learner?.course?.cover_image?.original_url || CourseImagePlaceholder}
                    alt={learner?.course?.title ?? 'Course thumbnail'}
                    onError={(e) => {
                      e.currentTarget.src = CourseImagePlaceholder
                    }}
                  />
                </div>
                <div className='flex grow flex-col justify-between gap-[--space-x2]'>
                  <h4 className='base-headline-2 line-clamp-1 text-[--foreground-default]'>
                    {learner?.course?.title ?? '-'}
                  </h4>

                  <div className='mt-auto flex flex-col gap-[--space-x2]'>
                    <div className='base-caption-2 flex items-center justify-between gap-[--space-x2] text-[--foreground-soft]'>
                      <span>{t('progress')}</span>
                      <span>{progressLabel !== '-' ? `${progressLabel} ${t('complete')}` : '-'}</span>
                    </div>
                    <Progress value={progressPercent} />
                  </div>
                </div>
              </div>

              <div className='course__card-content'>
                <div className='info__list flex flex-col'>
                  <div className='info__list-item flex items-center justify-between gap-[--space-x2] border-t border-[--border-muted] py-[--space-x2-5]'>
                    <div className='base-caption-1 flex grow flex-col gap-[--space-1]'>
                      <span className='text-[--foreground-soft]'>{t('courseStart&EndDate')}</span>
                      <span className='text-[--foreground-default]'>
                        {dateRange?.from && dateRange?.to
                          ? `${format(dateRange.from, 'dd.MM.yyyy')} - ${format(dateRange.to, 'dd.MM.yyyy')}`
                          : '-'}
                      </span>
                    </div>
                    <div className='shrink-0'>
                      <Popover
                        open={isDatePopoverOpen}
                        onOpenChange={(open) => {
                          setIsDatePopoverOpen(open)
                          if (open) setDraftDateRange(dateRange)
                        }}
                      >
                        <PopoverTrigger asChild>
                          <Button
                            className='min-w-[114px] rounded-full'
                            variant='secondary-accent'
                            size='sm'
                            leftContent={<CalendarIcon size={16} />}
                          >
                            {t('editDate')}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent align='end' className='w-auto p-0'>
                          <div className='flex flex-col'>
                            <AppCalendar
                              mode='range'
                              defaultMonth={draftDateRange?.from ?? dateRange?.from}
                              selected={draftDateRange}
                              onSelect={setDraftDateRange}
                              className='rounded-lg border shadow-sm'
                            />
                            <div className='flex justify-end border-t border-[--border-muted] p-[--space-x2]'>
                              <Button
                                size='md'
                                variant='primary-accent'
                                onClick={handleSaveDateRange}
                                disabled={!draftDateRange?.from || !draftDateRange?.to}
                              >
                                {t('save')}
                              </Button>
                            </div>
                          </div>
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>

                  <div className='info__list-item flex items-center justify-between gap-[--space-x2] border-t border-[--border-muted] py-[--space-x2-5]'>
                    <div className='base-caption-1 flex grow flex-col gap-[--space-1]'>
                      <span className='text-[--foreground-soft]'>{t('currentTopic')}</span>
                      <span className='line-clamp-2 text-balance text-[--foreground-default]'>
                        {learner?.course?.current_topic_title ?? '-'}
                      </span>
                    </div>
                    <div className='shrink-0'>
                      <Button
                        className='min-w-[114px] rounded-full'
                        variant='secondary-accent'
                        size='sm'
                        onClick={() => {
                          handleTabChange('course-edit')
                        }}
                      >
                        {t('edit')}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </TabsContent>

      <TabsContent value='course-edit' className='flex min-h-0 flex-1 flex-col'>
        <EditCourseProgress
          item={item}
          courseContentData={courseContentData}
          courseContentLoading={isCourseContentLoading}
          progressLabel={progressLabel}
          progressPercent={progressPercent}
          handleTabChange={handleTabChange}
        />
      </TabsContent>
    </Tabs>
  )
}
