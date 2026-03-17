import { Button, CourseStepper, Link, Loader, Tabs, TabsContent, TabsList, TabsTrigger } from '@new_components'
import { useContext, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { CourseProgressCtx } from '@/layouts/Root/layouts/Authorized/layouts/Learner/layouts/Lesson/pages/LessonLayout'
import { SignalConsumer } from '@src/components'
import FileList from '@src/new_components/core/File/FileList'
import { SidebarContext } from '@src/new_components/custom/Sidebar/components/Sidebar'
import { cn } from '@src/utils'
import { useSyncExternalStoreWithSelector } from 'use-sync-external-store/shim/with-selector'

import { VideoStep } from '../components/VideoStep'
import { TextStep } from '../components/TextStep'
import { useTranslation } from 'react-i18next'
import { QuizStep } from '../components/QuizStep'
import { ScormStep } from '../components/ScormStep'
import { last } from 'ramda'

const stepComponents = {
  OTHER: 'div',
  QUIZ: QuizStep,
  TEXT: TextStep,
  VIDEO: VideoStep,
  SCORM: ScormStep,
}

const HEADER_HEIGHT = 64
const CONTENT_GAP = 24

function CourseLearn() {
  const { t } = useTranslation()
  const ctx = useContext(CourseProgressCtx)!
  const courseProgressSignal = ctx.courseProgressSignal!,
    currentStepSignal = ctx.currentStepSignal!,
    currentTopicSignal = ctx.currentTopicSignal!,
    fetchStep = ctx.fetchStep!,
    stepsNormalizedSignal = ctx.stepsNormalizedSignal!,
    finishStepSignal = ctx.finishStepSignal!,
    moveNext = ctx.moveNext!,
    finishStep = ctx.finishStep!,
    fetchCourseProgress = ctx.fetchCourseProgress!

  const { data, isFetching, isLoading } = useSyncExternalStore(
    courseProgressSignal!.pureSubscribe,
    courseProgressSignal!.getValue,
  )
  const isSCORMType = useSyncExternalStoreWithSelector(
    currentStepSignal!.pureSubscribe,
    currentStepSignal!.getValue,
    undefined,
    (selection) => selection.data?.type === 'SCORM',
  )

  const lessonSidebarContext = useContext(SidebarContext)

  const stepNavRef = useRef<HTMLDivElement>(null)
  const stepFooterRef = useRef<HTMLDivElement>(null)
  const [contentOffset, setContentOffset] = useState<number | undefined>(undefined)

  useEffect(() => {
    if (isSCORMType) {
      lessonSidebarContext?.setOpen(false)
    }

    const updateOffset = () => {
      const footerHeight = stepFooterRef.current?.offsetHeight || 0
      const navHeight = stepNavRef.current?.offsetHeight || 0
      const totalOffset = HEADER_HEIGHT + CONTENT_GAP + footerHeight + navHeight
      setContentOffset(totalOffset)
    }

    const observer = new ResizeObserver(() => {
      updateOffset()
    })

    if (stepFooterRef.current) {
      observer.observe(stepFooterRef.current)
    }

    if (stepNavRef.current) {
      observer.observe(stepNavRef.current)
    }

    updateOffset()

    return () => {
      observer.disconnect()
    }
  }, [isSCORMType])

  useEffect(() => {
    if (!import.meta.env.PROD) return

    const disableContextMenu = (e: MouseEvent) => e.preventDefault()
    const disableKeys = (e: KeyboardEvent) => {
      if (
        e.key === 'F12' ||
        (e.ctrlKey && e.shiftKey && ['I', 'J', 'C'].includes(e.key)) ||
        (e.ctrlKey && e.key === 'U')
      ) {
        e.preventDefault()
      }
    }

    document.addEventListener('contextmenu', disableContextMenu)
    document.addEventListener('keydown', disableKeys)

    return () => {
      document.removeEventListener('contextmenu', disableContextMenu)
      document.removeEventListener('keydown', disableKeys)
    }
  }, [])

  return (
    <section className='grow'>
      {isFetching || isLoading ? (
        <div className='flex items-center justify-center pt-20'>
          <Loader size='lg' variant='primary' />
        </div>
      ) : (
        <div className={cn('flex flex-col gap-[--space-x6] px-[--space-x10]', isSCORMType && 'px-0')}>
          <div className='flex flex-col'>
            {!isSCORMType ? (
              <div ref={stepNavRef} className='flex flex-wrap gap-[--space-1] py-[--space-x4]'>
                {data?.type?.value !== 'XAPI' ? (
                  <SignalConsumer signal={currentTopicSignal!}>
                    {({ value: topic }) =>
                      topic?.steps?.map((item) => (
                        <SignalConsumer key={item.id} signal={currentStepSignal!}>
                          {({ value: { data: currentStep } }) => {
                            return (
                              <CourseStepper
                                onClick={async () => {
                                  await fetchStep!({
                                    chapter_id: item.chapter_id!,
                                    course_id: item.course_id!,
                                    step_id: item.id!,
                                    topic_id: item.topic_id!,
                                  })
                                }}
                                disabled={item.status === 'CLOSED'}
                                isLabel
                                isActive={item.id === currentStep?.id}
                                variant={item?.type!}
                                status={item.status}
                              />
                            )
                          }}
                        </SignalConsumer>
                      ))
                    }
                  </SignalConsumer>
                ) : null}
              </div>
            ) : null}

            {data?.type?.value === 'XAPI' && <ScormStep contentOffset={contentOffset} url={data?.xapi_course_url} />}
            <SignalConsumer signal={currentStepSignal!}>
              {({ value: { data: currentStep, isLoading } }) => {
                const StepComponent = currentStep?.type ? stepComponents[currentStep.type] : 'div'
                return (
                  <>
                    <StepComponent
                      {...(currentStep?.type === 'SCORM' && { contentOffset })}
                      step={currentStep}
                      loading={isLoading!}
                    />
                  </>
                )
              }}
            </SignalConsumer>
          </div>

          <div
            ref={stepFooterRef}
            className={cn(
              'flex flex-col gap-[--space-x8] pb-[--space-x10]',
              isSCORMType && 'px-[--space-x4] py-[--space-x2]',
            )}
          >
            <SignalConsumer signal={currentStepSignal}>
              {({ value: { data: currentStep } }) =>
                currentStep?.materials.length ? (
                  <Tabs defaultValue='value-1'>
                    <TabsList block>
                      {currentStep?.materials.length ? (
                        <TabsTrigger value='value-1'>{t('resources')}</TabsTrigger>
                      ) : null}
                    </TabsList>
                    <TabsContent className='pt-[--space-x8]' value='value-1'>
                      {currentStep?.materials ? <FileList files={currentStep.materials} /> : null}
                    </TabsContent>
                  </Tabs>
                ) : null
              }
            </SignalConsumer>

            <div className='mt-auto flex justify-end'>
              {isSCORMType ? (
                <SignalConsumer signal={currentStepSignal!}>
                  {({ value: { data: currentStep } }) => {
                    return (
                      <Button asChild variant='outline-success'>
                        <Link
                          className='w-fit'
                          disabled
                          preload={false}
                          to='/learner/course-details/$id'
                          params={{ id: `${currentStep?.course_id}` }}
                        >
                          {t('finishCourse')}
                        </Link>
                      </Button>
                    )
                  }}
                </SignalConsumer>
              ) : (
                <SignalConsumer signal={finishStepSignal}>
                  {({ value: isFinishing }) => {
                    return (
                      <SignalConsumer signal={stepsNormalizedSignal}>
                        {({ value: normalizedSteps }) => (
                          <SignalConsumer signal={currentStepSignal!}>
                            {({ value: { data: currentStep, isFetching } }) => {
                              const isLast = last(normalizedSteps)?.id === currentStep?.id

                              return currentStep?.type === 'TEXT' && currentStep.status !== 'COMPLETED' ? (
                                <Button
                                  variant='primary-success'
                                  loading={isFetching}
                                  onClick={async () => {
                                    await finishStep({
                                      course_id: currentStep.course_id || 0,
                                      chapter_id: currentStep.chapter_id!,
                                      step_id: currentStep.id!,
                                      topic_id: currentStep.topic_id!,
                                    })
                                    await fetchStep({
                                      chapter_id: currentStep.chapter_id!,
                                      step_id: currentStep.id!,
                                      topic_id: currentStep.topic_id!,
                                      course_id: currentStep.course_id!,
                                    })
                                    isLast && (await fetchCourseProgress())
                                  }}
                                  size='md'
                                >
                                  {t('markAsCompleted')}
                                </Button>
                              ) : !isLast ? (
                                <Button
                                  variant='primary-accent'
                                  loading={isFetching || isFinishing}
                                  disabled={currentStep?.status !== 'COMPLETED'}
                                  onClick={() => {
                                    moveNext(currentStep?.id!)
                                  }}
                                  size='md'
                                >
                                  {t('nextStep')}
                                </Button>
                              ) : isLast ? (
                                <Button asChild variant='outline-success'>
                                  <Link
                                    className='w-fit'
                                    preload={false}
                                    to='/learner/course-details/$id'
                                    params={{ id: `${currentStep?.course_id}` }}
                                  >
                                    {t('finishCourse')}
                                  </Link>
                                </Button>
                              ) : null
                            }}
                          </SignalConsumer>
                        )}
                      </SignalConsumer>
                    )
                  }}
                </SignalConsumer>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default CourseLearn
