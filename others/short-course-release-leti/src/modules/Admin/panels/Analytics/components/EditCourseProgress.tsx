import { formatPhoneNumber } from '@/helpers'
import { courseContentQuery, enrollmentApi } from '@/modules/Enrollment/api'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@radix-ui/react-accordion'
import { AvatarText, Button, ButtonIcon, Loader, Progress } from '@/new_components'
import { definitions } from '@/types/schema'
import { useMutation } from '@tanstack/react-query'
import { ChevronDown, ChevronLeft } from 'lucide-react'
import { isEmpty } from 'ramda'
import { useTranslation } from 'react-i18next'
import { Lock, TickCircle } from 'iconsax-react'
import { cn, queryClient } from '@/utils'
import { useSignal } from '@/hooks'
import { SignalConsumer } from '@/components'
import { toast } from 'sonner'
import { useContext } from 'react'
import { AdminPanelCtx } from '@/modules/Admin/contexts/AdminPanelCtx'
import { CourseImagePlaceholder } from '@src/assets/images'

type Props = {
  state?: boolean
  item: definitions['EnrollmentListInfoDTO'] | null
  courseContentData?: definitions['EnrollmentCourseContentInfoDTO'] | null
  courseContentLoading?: boolean
  progressLabel: string
  progressPercent: number
  handleTabChange(value: string): void
}

type CompletedItem = {
  chapter_id: number
  topic_ids: number[]
}

type CompletedItemsSignalValue = {
  completedItems: CompletedItem[]
}

type TopicInOrder = {
  id: number
  chapter_id: number
  status_type?: string
}

export default function EditCourseProgress({
  item,
  courseContentData,
  courseContentLoading = false,
  progressLabel,
  progressPercent,
  handleTabChange,
}: Props) {
  const { t } = useTranslation()
  const { fetchEnrollmentList } = useContext(AdminPanelCtx)
  const enrollmentId = item?.id
  const enrollmentIdStr = `${enrollmentId || ''}`
  const isLoading = courseContentLoading
  const completedItemsSignal = useSignal<CompletedItemsSignalValue>({ completedItems: [] })
  const orderedTopics: TopicInOrder[] = (courseContentData?.chapters ?? []).flatMap((chapter) =>
    (chapter.topics ?? [])
      .filter((topic) => (topic?.id || 0) > 0)
      .map((topic) => ({
        id: topic.id!,
        chapter_id: chapter?.id || 0,
        status_type: topic?.status_type,
      })),
  )
  const topicOrderIndexMap = new Map<number, number>()
  orderedTopics.forEach((topic, index) => {
    if (topic?.id) {
      topicOrderIndexMap.set(topic.id, index)
    }
  })

  const { mutate: saveAction } = useMutation({
    mutationKey: courseContentQuery({ id: enrollmentIdStr }).queryKey,
    mutationFn: (data: CompletedItemsSignalValue) => {
      if (!enrollmentId) {
        throw new Error('Enrollment id is missing')
      }

      return enrollmentApi('course-info/progress-edit', 'put', {
        data: {
          id: enrollmentId,
          chapters: data.completedItems.map((completedItem) => ({
            id: completedItem.chapter_id,
            topics: completedItem.topic_ids,
          })),
        },
      })
    },
    onSuccess: async () => {
      await fetchEnrollmentList?.({})
      await queryClient.invalidateQueries({
        queryKey: courseContentQuery({ id: enrollmentIdStr }).queryKey,
      })
      completedItemsSignal((draft) => {
        draft.completedItems = []
      })
      toast.success('Progress updated successfully!', {
        position: 'top-right',
        richColors: true,
      })
    },
    onError: (error: unknown) => {
      const apiError = error as { message?: string; data?: { message?: string } } | undefined
      toast.error(apiError?.data?.message || apiError?.message || 'Error!', {
        position: 'top-right',
        richColors: true,
      })
    },
  })

  function handleCompleteItem(id: number, topicsInOrder?: TopicInOrder[], topicOrderIndex?: number) {
    if (!id) return

    completedItemsSignal((draft) => {
      const pendingTopicIds = draft.completedItems.flatMap((completedItem) => completedItem.topic_ids)
      const isAlreadyPendingComplete = pendingTopicIds.includes(id)

      if (isAlreadyPendingComplete) {
        const hasOrderedTopics =
          Array.isArray(topicsInOrder) &&
          topicsInOrder.length > 0 &&
          typeof topicOrderIndex === 'number' &&
          topicOrderIndex >= 0

        if (hasOrderedTopics && typeof topicOrderIndex === 'number') {
          const rollbackIds = new Set(
            topicsInOrder
              .slice(topicOrderIndex)
              .map((topic) => topic.id || 0)
              .filter((topicId) => topicId > 0),
          )

          draft.completedItems = draft.completedItems
            .map((completedItem) => ({
              ...completedItem,
              topic_ids: completedItem.topic_ids.filter((topicId) => !rollbackIds.has(topicId)),
            }))
            .filter((completedItem) => completedItem.topic_ids.length > 0)
          return
        }

        draft.completedItems = draft.completedItems
          .map((completedItem) => ({
            ...completedItem,
            topic_ids: completedItem.topic_ids.filter((topicId) => topicId !== id),
          }))
          .filter((completedItem) => completedItem.topic_ids.length > 0)
        return
      }

      const hasOrderedTopics =
        Array.isArray(topicsInOrder) &&
        topicsInOrder.length > 0 &&
        typeof topicOrderIndex === 'number' &&
        topicOrderIndex >= 0

      if (hasOrderedTopics && typeof topicOrderIndex === 'number') {
        const pendingTopicIdsSet = new Set(pendingTopicIds)
        const topicsToAdd = topicsInOrder.slice(0, topicOrderIndex + 1).filter((topic) => {
          const topicId = topic?.id || 0
          const isAlreadyCompleted =
            topic?.status_type === 'SYSTEM_COMPLETED' ||
            topic?.status_type === 'USER_COMPLETED' ||
            topic?.status_type === 'ACTIVE'

          return topicId && topic.chapter_id > 0 && !isAlreadyCompleted && !pendingTopicIdsSet.has(topicId)
        })

        if (topicsToAdd.length > 0) {
          topicsToAdd.forEach((topic) => {
            const completedItemIndex = draft.completedItems.findIndex(
              (completedItem) => completedItem.chapter_id === topic.chapter_id,
            )

            if (completedItemIndex === -1) {
              draft.completedItems.push({
                chapter_id: topic.chapter_id,
                topic_ids: [topic.id],
              })
              return
            }

            const currentCompletedItem = draft.completedItems[completedItemIndex]
            if (!currentCompletedItem.topic_ids.includes(topic.id)) {
              currentCompletedItem.topic_ids.push(topic.id)
            }
          })
          return
        }
      }

      const fallbackTopic = topicsInOrder?.find((topic) => topic.id === id)
      const chapterId = fallbackTopic?.chapter_id || 0
      if (!chapterId) return

      const completedItemIndex = draft.completedItems.findIndex(
        (completedItem) => completedItem.chapter_id === chapterId,
      )

      if (completedItemIndex === -1) {
        draft.completedItems.push({
          chapter_id: chapterId,
          topic_ids: [id],
        })
        return
      }

      const currentCompletedItem = draft.completedItems[completedItemIndex]
      if (!currentCompletedItem.topic_ids.includes(id)) {
        currentCompletedItem.topic_ids.push(id)
      }
    })
  }

  function handleResetAndBack() {
    completedItemsSignal((draft) => {
      draft.completedItems = []
    })
    handleTabChange('course-overview')
  }

  return (
    <div className='flex min-h-0 flex-1 flex-col gap-[--space-x5] p-[--space-x4] pb-[--space-x6] text-[--foreground-default]'>
      <div className='flex shrink-0 flex-col gap-[--space-x5]'>
        <div
          className='__header flex cursor-pointer items-center gap-[--space-x3]'
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            handleResetAndBack()
          }}
        >
          <ButtonIcon icon={<ChevronLeft />} size='sm' variant='secondary-neutral' />

          <h2 className='base-headline-2'>{t('editProgress')}</h2>
        </div>

        <div className='flex flex-col gap-[--space-x2]'>
          <p className='base-caption-1 text-[--foreground-soft]'>{t('student')}</p>

          <div className='flex items-center gap-[--space-x2]'>
            <AvatarText
              direction='vertical'
              size='lg'
              name={`${courseContentData?.student?.lastname ?? ''} ${courseContentData?.student?.firstname ?? ''}`}
              subtitle={courseContentData?.student?.phone ? formatPhoneNumber(courseContentData.student.phone) : ''}
              avatarProps={{ size: 'xl', src: courseContentData?.student?.profile_pic?.original_url }}
            />
          </div>
        </div>

        <div className='flex flex-col gap-[--space-x2]'>
          <p className='base-caption-1 text-[--foreground-soft]'>{t('course')}</p>

          <div className='course__card-top flex flex-row gap-[--space-x2]'>
            <div className='cover__image size-[56px] shrink-0 rounded-sm bg-[--background-surface-4]'>
              <img
                className='h-full w-full object-cover'
                src={courseContentData?.course?.cover_image?.original_url || CourseImagePlaceholder}
                alt={courseContentData?.course?.title ?? 'Course thumbnail'}
                onError={(e) => {
                  e.currentTarget.src = CourseImagePlaceholder
                }}
              />
            </div>

            <div className='flex grow flex-col justify-between gap-[--space-x2]'>
              <h4 className='base-headline-2 line-clamp-1 text-[--foreground-default]'>
                {courseContentData?.course?.title ?? '-'}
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
        </div>
      </div>

      <div className='__course_content flex min-h-0 flex-1 flex-col gap-[--space-x2]'>
        <div className='flex items-center justify-between'>
          <p className='base-caption-1 text-[--foreground-soft]'>{t('courseContent')}</p>

          <p className='base-caption-1 text-[--foreground-soft]'>{t('status')}</p>
        </div>

        <div className='__list flex min-h-0 flex-1 flex-col overflow-y-auto'>
          {isLoading ? (
            <div className='flex w-full items-center justify-center pt-4'>
              <Loader size='md' variant='primary' />
            </div>
          ) : (
            <SignalConsumer signal={completedItemsSignal}>
              {({ value: { completedItems } }) => {
                const pendingTopicIds = new Set(completedItems.flatMap((completedItem) => completedItem.topic_ids))

                return (
                  <Accordion type='single' collapsible className='flex flex-col gap-[--space-x3]'>
                    {courseContentData?.chapters && !isEmpty(courseContentData?.chapters) ? (
                      courseContentData?.chapters?.map((chapter) => {
                        return (
                          <AccordionItem key={chapter.id} value={`item-${chapter.id}`}>
                            <AccordionTrigger className='flex items-center gap-[--space-x3] py-[--space-x1-5] text-[--foreground-default] transition-all [&[data-state=open]>svg]:rotate-180'>
                              <ChevronDown className='size-[--size-16] shrink-0 transition-transform duration-200' />

                              <h2 className='base-headline-2 text-left'>{chapter.title || ''}</h2>
                            </AccordionTrigger>

                            <AccordionContent className='flex flex-col pl-[--space-x7]'>
                              {chapter.topics?.map((topic) => {
                                // const isIncomplete = topic?.status_type === 'INCOMPLETE'
                                // const isLocked = topic?.status_type === 'LOCKED'
                                const topicOrderIndex = topic?.id ? topicOrderIndexMap.get(topic.id) : undefined
                                const isPendingComplete = pendingTopicIds.has(topic?.id || 0)
                                const isSystemCompleted = topic?.status_type === 'SYSTEM_COMPLETED' || isPendingComplete
                                const isUserCompleted = topic?.status_type === 'USER_COMPLETED'

                                return (
                                  <div
                                    key={topic.id}
                                    className='__item flex items-center gap-[--space-x3] py-[--space-x1-5]'
                                  >
                                    <div
                                      className={cn(
                                        '__content base-paragraph-2 flex flex-1 items-start gap-[--space-1]',
                                        isSystemCompleted || isUserCompleted
                                          ? 'text-[--foreground-default]'
                                          : 'text-[--foreground-muted]',
                                      )}
                                    >
                                      <h5>{topic.title || ''}</h5>
                                    </div>

                                    {isUserCompleted ? (
                                      <ButtonIcon icon={<TickCircle variant='Bold' />} variant='secondary-success' />
                                    ) : isSystemCompleted ? (
                                      <ButtonIcon
                                        onClick={
                                          isPendingComplete
                                            ? () => handleCompleteItem(topic?.id || 0, orderedTopics, topicOrderIndex)
                                            : undefined
                                        }
                                        icon={<TickCircle variant='Bold' />}
                                        variant='secondary-accent'
                                      />
                                    ) : (
                                      <ButtonIcon
                                        onClick={() =>
                                          handleCompleteItem(topic?.id || 0, orderedTopics, topicOrderIndex)
                                        }
                                        icon={<Lock variant='Linear' />}
                                        variant='outline-neutral'
                                      />
                                    )}
                                  </div>
                                )
                              })}
                            </AccordionContent>
                          </AccordionItem>
                        )
                      })
                    ) : (
                      <div className='flex w-full items-center justify-center pt-1'>
                        <h5>List is empty...</h5>
                      </div>
                    )}
                  </Accordion>
                )
              }}
            </SignalConsumer>
          )}
        </div>
      </div>

      <div className='flex flex-col gap-[--space-x1-5]'>
        <SignalConsumer signal={completedItemsSignal}>
          {({ value }) => (
            <Button block variant='primary-accent' onClick={() => saveAction(value)} disabled={!enrollmentId}>
              {t('save')}
            </Button>
          )}
        </SignalConsumer>

        <Button block variant='secondary-neutral' onClick={handleResetAndBack}>
          {t('cancel')}
        </Button>
      </div>
    </div>
  )
}
