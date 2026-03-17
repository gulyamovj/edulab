import { Outlet, getRouteApi, redirect } from '@tanstack/react-router'
import { createContext, useEffect } from 'react'
import { AuthorizedHeader, EmptyState, LessonHeader, LessonSidebar } from '@new_components'
import { useAuth } from '@src/context/AuthProvider'
import { SidebarProvider } from '@src/new_components/custom/Sidebar/components/Sidebar'
import { Target, useSignal } from '@hooks'
import { Data } from '@helpers/httpClient'
import { definitions } from '@schema'
import { courseLearnApi } from '@src/modules/CourseLearn/api'
import { AxiosResponse } from 'axios'
import { toast } from 'sonner'
import { pathOr } from 'ramda'
import { changeSignalStatus } from '@helpers/changeSignalStatus'
import { useIsMobile } from '@hooks'
import { useTranslation } from 'react-i18next'
import { ComingSoon } from '@/assets/images/illustrations'

type stepsNormalizedType = {
  type: definitions['TopicStepForLearningInfoDTO']['type']
  id: number
  topic_id: number
  chapter_id: number
  course_id: number
}[]

export const CourseProgressCtx = createContext<{
  courseProgressSignal: Target<Data<definitions['CourseForLearningInfoDTO'] | null>> | null
  /**
   * # **Update this signal with "TopicStepForLearningInfoDTO" data fetched from the server only!**
   */
  currentStepSignal: Target<Data<definitions['TopicStepForLearningInfoDTO'] | null>> | null
  /**
   * This signal helps to traverse (going back and forth) thru steps without needing to look for a step in topics and check if it is last.\
   * Ideally the data always should come from backend cuz constructing normalized step list locally does not guarantee the right order of steps.
   */
  stepsNormalizedSignal: Target<stepsNormalizedType> | null
  currentTopicSignal: Target<definitions['TopicForLearningInfoDTO'] | null> | null
  finishStepSignal: Target<boolean> | null
  currentChapterSignal: Target<definitions['ChapterForLearningInfoDTO'] | null> | null
  /**
   * ## Warning! Update `currentChapterSignal` and `currentTopicSignal` when this function is called
   */
  fetchCourseProgress: (() => Promise<AxiosResponse<definitions['CourseForLearningInfoDTO']>> | undefined) | null
  finishStep:
    | ((args: {
        course_id: number
        chapter_id: number
        step_id: number
        topic_id: number
      }) => Promise<AxiosResponse<definitions['TopicProgressFullInfoDTO']> | undefined>)
    | null
  fetchStep:
    | ((args: { chapter_id: number; course_id: number; step_id: number; topic_id: number }) => Promise<void>)
    | null
  /**
   *
   * @param stepId Current step id
   */
  moveNext: ((stepId: number) => Promise<void>) | null
}>({
  courseProgressSignal: null,
  currentStepSignal: null,
  stepsNormalizedSignal: null,
  currentChapterSignal: null,
  currentTopicSignal: null,
  fetchCourseProgress: null,
  finishStepSignal: null,
  finishStep: null,
  fetchStep: null,
  moveNext: null,
})

// CHANGED: Updated route path to reflect new AuthorizedLayout hierarchy
const router = getRouteApi('/authorizedLayout/learnerLayout/lessonLayoutRoutes/learn/course/$id')

export function LessonLayout() {
  const userInfo = useAuth()
  const { id } = router.useParams()
  const navigate = router.useNavigate()
  const isMobile = useIsMobile()
  const { t } = useTranslation()
  const courseProgressSignal = useSignal<Data<definitions['CourseForLearningInfoDTO'] | null>>({
    data: null,
    status: 'idle',
    error: null,
    isFetching: false,
    isIdle: true,
    isLoading: false,
  })
  /**
   * # **Update this signal with "TopicStepForLearningInfoDTO" data fetched from the server only!**
   */
  const currentStepSignal = useSignal<Data<definitions['TopicStepForLearningInfoDTO'] | null>>({
    data: null,
    status: 'idle',
    error: null,
    isFetching: false,
    isIdle: true,
    isLoading: false,
  })
  const currentTopicSignal = useSignal<definitions['TopicForLearningInfoDTO'] | null>(null)
  const currentChapterSignal = useSignal<definitions['ChapterForLearningInfoDTO'] | null>(null)
  const finishStepSignal = useSignal(false)

  /**
   * This signal helps to traverse (going back and forth) thru steps without needing to look for a step in topics and check if it is last.\
   * Ideally the data always should come from backend cuz constructing normalized step list locally does not guarantee the right order of steps.
   */
  const stepsNormalizedSignal = useSignal<stepsNormalizedType>([], 'stepsNormalizedSignal')
  const collapsibleMapSignal = useSignal<Record<string, boolean>>({})
  const activeTopicSignal = useSignal<number>(-1)

  useEffect(() => {
    if (!userInfo) {
      navigate({ to: '/login' })
    } else {
      const res = fetchCourseProgress()
      if (res) {
        res.then(({ data }) => {
          const currentProgress = data.current_active
          collapsibleMapSignal((draft) => {
            draft[currentProgress?.chapter_id!] = true
          })
          activeTopicSignal.value = currentProgress?.topic_id || -1

          const chapter = data.chapters?.find((item) => item.id === currentProgress?.chapter_id)
          const topic = chapter?.topics?.find((item) => item.id === currentProgress?.topic_id)

          if (chapter) {
            currentChapterSignal.value = {
              description: chapter?.description,
              id: chapter?.id,
              priority: chapter?.priority!,
              status: chapter?.status,
              title: chapter?.title,
              course_id: chapter?.course_id,
              topics: chapter?.topics,
            }
          }

          if (topic) {
            currentTopicSignal.value = {
              description: topic?.description,
              id: topic?.id,
              priority: topic?.priority!,
              status: topic?.status,
              title: topic?.title,
              steps_info: topic?.steps_info,
              chapter_id: topic?.chapter_id,
              course_id: topic?.course_id,
              steps: topic?.steps,
            }
          }

          /**
           * This is temporarily. Normalized steps should be sent from backend
           */
          const steps: stepsNormalizedType = []
          data.chapters?.forEach((chapter) => {
            chapter.topics?.forEach((topic) => {
              topic.steps?.forEach((step) => {
                steps.push({
                  type: step.type,
                  id: step.id!,
                  topic_id: topic.id!,
                  chapter_id: chapter.id!,
                  course_id: data.id!,
                })
              })
            })
          })
          stepsNormalizedSignal.value = steps

          if (currentProgress?.topic_id) {
            currentStepSignal((draft) => {
              draft.status = 'loading'
              draft.isLoading = true
              draft.isFetching = true
              draft.isIdle = false
            })
            courseLearnApi('', 'get', {
              queryParams: {
                chapter_id: data.current_active?.chapter_id,
                course_id: data.id,
                step_id: data.current_active?.step_id,
                topic_id: data.current_active?.topic_id,
              },
            })
              .then(({ data }) => {
                currentStepSignal((draft) => {
                  draft.status = 'idle'
                  draft.isLoading = false
                  draft.isFetching = false
                  draft.isIdle = true
                  draft.data = data
                })
              })
              .catch((error) => {
                currentStepSignal((draft) => {
                  draft.status = 'idle'
                  draft.isLoading = false
                  draft.isFetching = false
                  draft.isIdle = true
                  draft.error = error
                })
              })
          }
          courseProgressSignal((draft) => {
            draft.data = data
            draft.status = 'idle'
            draft.isLoading = false
            draft.isFetching = false
            draft.isIdle = true
          })
        })
      }
    }
  }, [])

  function fetchCourseProgress() {
    if (id) {
      courseProgressSignal((draft) => {
        draft.status = draft.data ? 'fetching' : 'loading'
        draft.isFetching = !!draft.data
        draft.isLoading = !draft.data
      })
      const res = courseLearnApi('{id}', 'get', { pathParams: { id: id } })
        .then((res) => {
          courseProgressSignal((draft) => {
            draft.data = res.data
            draft.status = 'idle'
            draft.isLoading = false
            draft.isFetching = false
            draft.isIdle = true
          })
          return res
        })
        .catch((error) => {
          courseProgressSignal((draft) => {
            draft.error = error
            draft.status = 'idle'
            draft.isLoading = false
            draft.isFetching = false
            draft.isIdle = true
          })

          toast.error(pathOr('Error', ['data', 'message'], error), {
            position: 'top-right',
            richColors: true,
          })

          throw redirect({
            to: '/course-overview/$id',
            params: { id },
            replace: true,
          })
        })
      return res
    }
  }

  /**
   *
   * @param stepId Current step id
   */
  async function moveNext(stepId: number) {
    const steps = stepsNormalizedSignal.getValue()
    const currentStepIndex = steps.findIndex((item) => item.id === stepId)
    const nextStep = steps[currentStepIndex + 1]

    if (nextStep) {
      currentStepSignal((draft) => {
        draft.status = draft.data ? 'fetching' : 'loading'
        draft.isFetching = !!draft.data
        draft.isLoading = !draft.data
        draft.isIdle = false
      })

      const courseResponse = await fetchCourseProgress()

      if (courseResponse?.data) {
        const nextChapter = courseResponse.data.chapters?.find((item) => item.id === nextStep.chapter_id)
        const nextTopic = nextChapter?.topics?.find((item) => item.id === nextStep.topic_id)

        if (nextChapter) {
          collapsibleMapSignal((draft) => {
            draft[nextChapter.id!] = true
          })
        }

        if (nextTopic) {
          activeTopicSignal.value = nextTopic.id!
        }

        currentChapterSignal((draft) => {
          if (draft) {
            draft.description = nextChapter?.description
            draft.id = nextChapter?.id
            draft.priority = nextChapter?.priority!
            draft.status = nextChapter?.status
            draft.title = nextChapter?.title
            draft.course_id = nextChapter?.course_id
            draft.topics = nextChapter?.topics
          }
        })

        currentTopicSignal((draft) => {
          if (draft) {
            draft.description = nextTopic?.description
            draft.id = nextTopic?.id
            draft.priority = nextTopic?.priority!
            draft.status = nextTopic?.status
            draft.title = nextTopic?.title
            draft.steps_info = nextTopic?.steps_info
            draft.chapter_id = nextTopic?.chapter_id
            draft.course_id = nextTopic?.course_id
            draft.steps = nextTopic?.steps
          }
        })
      }
      try {
        const stepResponse = await courseLearnApi('', 'get', {
          queryParams: {
            chapter_id: nextStep.chapter_id,
            course_id: nextStep.course_id,
            step_id: nextStep.id!,
            topic_id: nextStep.topic_id,
          },
        })

        changeSignalStatus(currentStepSignal, 'idle', { data: stepResponse.data })
      } catch (error) {
        changeSignalStatus(currentStepSignal, 'idle', { error })
      }
    }
  }

  async function finishStep({
    course_id,
    chapter_id,
    step_id,
    topic_id,
  }: {
    course_id: number
    chapter_id: number
    step_id: number
    topic_id: number
  }) {
    try {
      finishStepSignal.value = true

      return await courseLearnApi('complete', 'post', {
        data: {
          course_id,
          chapter_id,
          step_id,
          topic_id,
        },
      })
    } catch (error) {
      toast.error(pathOr('Error', ['data', 'message'], error), {
        position: 'top-right',
        richColors: true,
      })
    } finally {
      finishStepSignal.value = false
    }
  }

  async function fetchStep({
    chapter_id,
    course_id,
    step_id,
    topic_id,
  }: {
    chapter_id: number
    course_id: number
    step_id: number
    topic_id: number
  }) {
    try {
      currentStepSignal((draft) => {
        draft.status = draft.data ? 'fetching' : 'loading'
        draft.isFetching = !!draft.data
        draft.isLoading = !draft.data
        draft.isIdle = false
      })
      const res = await courseLearnApi('', 'get', {
        queryParams: {
          chapter_id,
          course_id,
          step_id,
          topic_id,
        },
      })
      changeSignalStatus(currentStepSignal, 'idle', { data: res.data })
    } catch (error) {
      changeSignalStatus(currentStepSignal, 'idle', { error })
      toast.error(pathOr('Error', ['data', 'message'], error), {
        position: 'top-right',
        richColors: true,
      })
    }
  }

  if (isMobile) {
    return (
      <div className='flex h-full flex-col bg-[--background-page-3] p-[--space-x4]'>
        <AuthorizedHeader />
        <EmptyState image={ComingSoon} title={t('notAvailableOnMobile')} description={t('notAvailableOnMobileDesc')} />
      </div>
    )
  }

  return (
    <CourseProgressCtx.Provider
      value={{
        courseProgressSignal,
        currentStepSignal,
        stepsNormalizedSignal,
        currentTopicSignal,
        currentChapterSignal,
        finishStepSignal,
        fetchCourseProgress,
        finishStep,
        fetchStep,
        moveNext,
      }}
    >
      <LessonHeader />
      <SidebarProvider>
        <LessonSidebar collapsibleMapSignal={collapsibleMapSignal} activeSignal={activeTopicSignal} />
        <Outlet />
      </SidebarProvider>
    </CourseProgressCtx.Provider>
  )
}
