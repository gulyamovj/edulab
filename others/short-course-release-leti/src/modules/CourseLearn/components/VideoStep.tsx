import { definitions } from '@schema'
import { cn } from '@utils'
import { useContext, useState } from 'react'
import { CourseProgressCtx } from '@/layouts/Root/layouts/Authorized/layouts/Learner/layouts/Lesson/pages/LessonLayout'
import { EmptyState, Skeleton, VideoPlayer } from '@src/new_components'
import { Illustration2 } from '@/assets/images/illustrations'
import { useTranslation } from 'react-i18next'

export function VideoStep({
  step,
  loading,
}: {
  step?: definitions['TopicStepForLearningInfoDTO'] | null
  loading: boolean
}) {
  // const lessonSidebarContext = useContext(SidebarContext)
  const { t } = useTranslation()
  const ctx = useContext(CourseProgressCtx)
  const [isCompleted, setCompleted] = useState(step?.status === 'COMPLETED')
  const [isFetching, setFetching] = useState(false)
  const finishStep = ctx.finishStep!
  const fetchStep = ctx.fetchStep!
  const courseProgressSignal = ctx.courseProgressSignal!

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault()
  }
  // const lessonSidebarState = lessonSidebarContext?.state

  // useEffect(() => {
  //   //if (!import.meta.env.PROD) return

  //   const disableContextMenu = (e: MouseEvent) => e.preventDefault()
  //   const disableKeys = (e: KeyboardEvent) => {
  //     if (
  //       e.key === 'F12' ||
  //       (e.ctrlKey && e.shiftKey && ['I', 'J', 'C'].includes(e.key)) ||
  //       (e.ctrlKey && e.key === 'U')
  //     ) {
  //       e.preventDefault()
  //     }
  //   }

  //   document.addEventListener('contextmenu', disableContextMenu)
  //   document.addEventListener('keydown', disableKeys)

  //   return () => {
  //     document.removeEventListener('contextmenu', disableContextMenu)
  //     document.removeEventListener('keydown', disableKeys)
  //   }
  // }, [])

  return (
    <div>
      <div
        className={
          cn()
          //lessonSidebarState === 'expanded' && '',
          //lessonSidebarState === 'collapsed' && 'h-[720px]',
        }
      >
        {/*<ReactPlayer
          wrapper={VideoPlayerWrapper}
          controls
          url={step?.media?.original_url}
          config={{
            file: {
              attributes: {
                controlsList: 'nodownload',
                onContextMenu: (e: MouseEvent) => e.preventDefault(),
              },
            },
          }}
          onProgress={({ played }) => {
            if (step?.id && played >= 0.8 && !isCompleted && !isFetching) {
              setFetching(true)

                finishStep({
                  chapter_id: step.chapter_id!,
                  step_id: step.id,
                  topic_id: step.topic_id!,
                })
                  .then((res) => {
                    setCompleted(true)
                    courseProgressSignal((draft) => {
                      draft.data!.overall_progress = res?.data.current_course_progress
                    })

                  fetchStep({
                    chapter_id: step.chapter_id!,
                    step_id: step.id!,
                    topic_id: step.topic_id!,
                    course_id: step.course_id!,
                  })
                })
                .finally(() => {
                  setFetching(false)
                })
            }
          }}
          // onEnded={() => {
          //   setFetching(true)
          //   if (!isFetching && step?.id) {
          //     console.log('moveNext')
          //     moveNext(step.id).finally(() => {
          //       setFetching(false)
          //     })
          //   }
          // }}
        />*/}

        {step?.media?.original_url ? (
          <div
            onContextMenu={handleContextMenu}
            className={cn(
              'relative aspect-video max-h-[640px] w-full overflow-hidden rounded-lg bg-[--background-surface-3]',
            )}
          >
            <VideoPlayer
              src={step?.media?.original_url || ''}
              onProgress={({ played }) => {
                if (step?.id && played >= 0.8 && !isCompleted && !isFetching) {
                  setFetching(true)

                  finishStep({
                    course_id: step.course_id!,
                    chapter_id: step.chapter_id!,
                    step_id: step.id,
                    topic_id: step.topic_id!,
                  })
                    .then((res) => {
                      setCompleted(true)
                      courseProgressSignal((draft) => {
                        draft.data!.overall_progress = res?.data.current_course_progress
                      })

                      fetchStep({
                        chapter_id: step.chapter_id!,
                        step_id: step.id!,
                        topic_id: step.topic_id!,
                        course_id: step.course_id!,
                      })
                    })
                    .finally(() => {
                      setFetching(false)
                    })
                }
              }}
            />
          </div>
        ) : (
          <EmptyState image={Illustration2} title={t('noVideoAvailable')} />
        )}
      </div>

      {step?.media?.original_url ? (
        <div className='flex flex-col gap-[--space-x2] pt-[--space-x5]'>
          <Skeleton loading={loading} className='h-6 w-[720px]' />
          <h2 className={cn('base-title-1 text-[--foreground-default]', loading && 'sr-only')}>{step?.title || ''}</h2>
        </div>
      ) : null}
    </div>
  )
}
