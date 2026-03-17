import {
  ButtonIcon,
  FunctionButton,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@new_components'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@radix-ui/react-tabs'
import { Text, VideoOctagon, MessageQuestion, Add } from 'iconsax-react'
import { GripHorizontal } from 'lucide-react'
import { VideoStep, TextStep, QuizStep } from './steps'
import { cn, queryClient } from '@utils'
import { useMutation } from '@tanstack/react-query'
import { stepApi } from '@/modules/Step/api'
import { questionApi } from '@/modules/Question/api'
import { useContext, useEffect } from 'react'
import { CourseCreateCtx } from '@/layouts/Root/layouts/Authorized/layouts/Teacher/layouts/CourseCreate/pages/CreatedCourseLayoutPage'
import { toast } from 'sonner'
import { CourseCreateFormType, StepType } from '../constants/type'
import { courseApi, courseInfoQuery } from '@/modules/Course/api'
import { transformCourseDataForAPI } from '../utils/transformCourseData'
import { useFormContext, useWatch } from 'react-hook-form'
import { useSignal } from '@/hooks'
import { SignalConsumer } from '@/components'
import { MainPendingComponent } from '@/layouts/Root/layouts/Public/layouts/Main/components/MainPendingComponent'
import { useTranslation } from 'react-i18next'
import { useCurrentIndices } from '../hooks'
import { DndContext, PointerSensor, closestCenter, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core'
import { SortableContext, rectSortingStrategy, useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { restrictToHorizontalAxis } from '@dnd-kit/modifiers'

/**
 * Icon mapping for different step types
 * Maps step type to corresponding icon component
 */
const iconMap = {
  VIDEO: <VideoOctagon />,
  TEXT: <Text />,
  QUIZ: <MessageQuestion />,
  SCORM: <MessageQuestion />,
  OTHER: <MessageQuestion />,
} as const

/**
 * Component mapping for different step types
 * Maps step type to corresponding step editor component
 */
const stepComponentMap = {
  VIDEO: VideoStep,
  TEXT: TextStep,
  QUIZ: QuizStep,
  SCORM: QuizStep,
  OTHER: QuizStep,
} as const

type SortableStepTabProps = {
  step: StepType
  isCurrent: boolean
  disabled?: boolean
}

function SortableStepTab({ step, isCurrent, disabled = false }: SortableStepTabProps) {
  const sortableId = String(step?.step_id || '')
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: sortableId,
    disabled,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.85 : 1,
  }

  return (
    <TabsTrigger asChild value={sortableId}>
      <div ref={setNodeRef} style={style} className='group relative flex flex-col gap-[--space-0-5]'>
        <span className='base-caption-1 text-center text-[--foreground-muted]'>{step.priority}</span>

        <ButtonIcon
          variant={isCurrent ? 'primary-accent' : 'secondary-neutral'}
          className='cursor-pointer'
          icon={iconMap[step.type || 'TEXT']}
        />

        <button
          type='button'
          className={cn(
            'pointer-events-none flex justify-center text-[--neutral-container-active] opacity-0 transition-opacity duration-300 group-hover:pointer-events-auto group-hover:opacity-100',
            disabled && 'cursor-not-allowed opacity-30 group-hover:pointer-events-none group-hover:opacity-30',
          )}
          aria-label='Drag step'
          disabled={disabled}
          {...attributes}
          {...listeners}
        >
          <GripHorizontal size={24} className='cursor-grab active:cursor-grabbing' />
        </button>
      </div>
    </TabsTrigger>
  )
}

function cloneStepForDuplicate(step: StepType): StepType {
  return {
    ...step,
    step_id: undefined,
    questions:
      step.questions?.map((question, questionIdx) => ({
        ...question,
        question_id: undefined,
        step_id: undefined,
        priority: questionIdx + 1,
        options:
          question.options?.map((option, optionIdx) => ({
            ...option,
            option_id: undefined,
            priority: optionIdx + 1,
          })) || [],
      })) || [],
  }
}

function mapStepPayload(step: StepType, topicId: number, priority: number) {
  return {
    id: step?.step_id,
    title: step?.title,
    type: step?.type,
    description: step?.description,
    video_file: step?.video_file?.map((file) => file?.src)?.[0],
    text: step?.text,
    priority,
    attachments: step?.attachments?.map((file) => file?.src),
    topic_id: step?.topic_id || topicId,
  }
}

function hasSequentialPriorities(steps: { priority?: number }[]) {
  return steps.every((step, index) => (step?.priority || 0) === index + 1)
}

/**
 * LessonSteps component
 * Manages steps within a topic/lesson
 *
 * Features:
 * - Add new steps (Text, Video, Quiz)
 * - Remove existing steps with proper cleanup
 * - Switch between steps using tabs
 * - Auto-sync with edit progress
 */
export function LessonSteps() {
  const { t } = useTranslation()
  // Get form context and course data
  const { control, getValues, setValue } = useFormContext<CourseCreateFormType>()
  const { id: courseId, courseInfoData } = useContext(CourseCreateCtx)
  const stepLoadingSignal = useSignal<{ addStepLoading: boolean; stepContentLoading: boolean; reorderLoading: boolean }>({
    addStepLoading: false,
    stepContentLoading: false,
    reorderLoading: false,
  })

  // Current active topic/lesson from edit progress
  const currActive = courseInfoData?.edit_progress
  const { currChapterIdx, currTopicIdx } = useCurrentIndices()

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    }),
  )

  const stepsPath = `chapters.${currChapterIdx}.topics.${currTopicIdx}.steps` as const
  const steps = useWatch({ control, name: stepsPath }) ?? []
  const topicIdPath = `chapters.${currChapterIdx}.topics.${currTopicIdx}.topic_id` as const

  function resetStepLoading() {
    stepLoadingSignal((draft) => {
      draft.addStepLoading = false
      draft.stepContentLoading = false
      draft.reorderLoading = false
    })
  }

  function getCurrentTopicId() {
    return getValues(topicIdPath) || currActive?.topic_id || 0
  }

  function saveCurrentCourseDraft(onSuccess: () => void) {
    saveAction(getValues(), {
      onSuccess,
      onError: () => {
        resetStepLoading()
      },
    })
  }

  /**
   * Sync current step with edit progress
   * Updates the active tab when edit progress changes
   */
  useEffect(() => {
    // Do not override explicit selection from edit-progress (e.g. when user switched lesson from sidebar)
    const step_id = currActive?.step_id || steps[steps.length - 1]?.step_id

    if (!currActive?.step_id && step_id) {
      courseApi('edit-progress/', 'post', {
        data: {
          ...currActive,
          step_id,
        },
      }).then(async () => {
        await queryClient.invalidateQueries({
          queryKey: courseInfoQuery({ id: courseId }).queryKey,
        })
      })
    }
  }, [courseId, currActive, steps])

  /**
   * Mutation for adding a new step to the current topic
   * Creates a new step and switches to it automatically
   * Automatically calculates priority as max(existing priorities) + 1
   */
  const { mutate: addStep } = useMutation({
    mutationKey: courseInfoQuery({ id: `${courseId}` }).queryKey,
    mutationFn: (data: StepType) => {
      // Find the highest priority from existing steps
      const maxPriority = steps.length > 0 ? Math.max(...steps.map((step) => step.priority || 0)) : 0
      const newPriority = maxPriority + 1

      return stepApi('', 'post', {
        data: {
          id: data?.step_id,
          title: data?.title,
          type: data.type,
          description: data?.description,
          video_file: data?.video_file?.map((file) => file?.src)?.[0],
          text: data?.text,
          priority: newPriority,
          attachments: data?.attachments?.map((file) => file?.src),
          topic_id: getCurrentTopicId(),
        },
      })
    },
    onSuccess: async (res) => {
      const newStepId = res?.data?.id

      if (newStepId) {
        // Update edit progress to the newly created step
        await courseApi('edit-progress/', 'post', {
          data: {
            ...currActive,
            step_id: newStepId,
          },
        }).then(async () => {
          // Refetch course data to get the newly created step
          await queryClient.refetchQueries({
            queryKey: courseInfoQuery({ id: `${courseId}` }).queryKey,
          })
        })
      } else {
        await queryClient.refetchQueries({
          queryKey: courseInfoQuery({ id: `${courseId}` }).queryKey,
        })
      }
      resetStepLoading()

      toast.success(t('stepAddedSuccessfully'), {
        position: 'top-right',
        richColors: true,
      })
    },
    onError: (error) => {
      toast.error(error.message ?? t('error'), {
        position: 'top-right',
        richColors: true,
      })
      resetStepLoading()
    },
  })

  /**
   * Mutation for removing a step from the current topic
   * Automatically switches to the last remaining step after deletion
   */
  const { mutate: removeStep } = useMutation({
    mutationKey: courseInfoQuery({ id: `${courseId}` }).queryKey,
    mutationFn: (id: number) => {
      stepLoadingSignal((draft) => {
        draft.stepContentLoading = true
      })

      return stepApi('{id}', 'delete', {
        pathParams: { id },
      })
    },
    onSuccess: async (_res, deletedStepId) => {
      const previousSteps = getValues(stepsPath) || []
      const deletedStepIndex = previousSteps.findIndex((step) => step?.step_id === deletedStepId)

      // Refetch to get fresh data
      await queryClient.refetchQueries({
        queryKey: courseInfoQuery({ id: `${courseId}` }).queryKey,
      })

      // Get fresh steps data from the cache after refetch
      const freshCourseData = queryClient.getQueryData(
        courseInfoQuery({ id: `${courseId}` }).queryKey,
      ) as typeof courseInfoData
      const chapter = freshCourseData?.chapters?.find((ch) => ch?.id === currActive?.chapter_id)
      const topic = chapter?.topics?.find((tp) => tp?.id === currActive?.topic_id)
      const freshSteps = topic?.steps || []
      const shouldNormalizePriorities = freshSteps.length > 0 && !hasSequentialPriorities(freshSteps)

      if (shouldNormalizePriorities) {
        for (const [index, step] of freshSteps.entries()) {
          await stepApi('', 'post', {
            data: {
              id: step?.id,
              title: step?.title,
              type: step?.type,
              description: step?.description,
              video_file: step?.media?.src,
              text: step?.text,
              priority: index + 1,
              attachments: step?.materials?.map((file) => file?.src),
              topic_id: step?.topic_id || getCurrentTopicId(),
            },
          })
        }

        await queryClient.refetchQueries({
          queryKey: courseInfoQuery({ id: `${courseId}` }).queryKey,
        })
      }

      const latestCourseData = queryClient.getQueryData(
        courseInfoQuery({ id: `${courseId}` }).queryKey,
      ) as typeof courseInfoData
      const latestChapter = latestCourseData?.chapters?.find((ch) => ch?.id === currActive?.chapter_id)
      const latestTopic = latestChapter?.topics?.find((tp) => tp?.id === currActive?.topic_id)
      const latestSteps = latestTopic?.steps || []

      // Update edit progress to point to the nearest remaining step
      if (latestSteps.length > 0) {
        const nextStepIndex = deletedStepIndex >= 0 ? Math.min(deletedStepIndex, latestSteps.length - 1) : 0
        const nextStepId = latestSteps[nextStepIndex]?.id

        // Update edit progress on the server
        await courseApi('edit-progress/', 'post', {
          data: {
            course_id: Number(courseId),
            chapter_id: currActive?.chapter_id,
            topic_id: currActive?.topic_id,
            step_id: nextStepId,
          },
        })
          .then(async () => {
            // Refetch again to sync with edit progress change
            await queryClient.refetchQueries({
              queryKey: courseInfoQuery({ id: `${courseId}` }).queryKey,
            })
          })
          .finally(() => {
            stepLoadingSignal((draft) => {
              draft.stepContentLoading = false
            })
          })
      } else {
        await courseApi('edit-progress/', 'post', {
          data: {
            course_id: Number(courseId),
            chapter_id: currActive?.chapter_id,
            topic_id: currActive?.topic_id,
          },
        }).finally(() => {
          stepLoadingSignal((draft) => {
            draft.stepContentLoading = false
          })
        })
      }

      toast.success(t('stepRemovedSuccessfully'), {
        position: 'top-right',
        richColors: true,
      })
    },
    onError: (error) => {
      toast.error(error.message ?? t('error'), {
        position: 'top-right',
        richColors: true,
      })

      stepLoadingSignal((draft) => {
        draft.stepContentLoading = false
      })
    },
  })

  /**
   * Mutation for saving course changes
   * Used before creating new steps to ensure current data is persisted
   */
  const { mutate: saveAction } = useMutation({
    mutationKey: courseInfoQuery({ id: courseId }).queryKey,
    mutationFn: (data: CourseCreateFormType) => {
      return courseApi('details', 'post', {
        data: transformCourseDataForAPI(data, courseId),
      })
    },
    onError: (error) => {
      toast.error(error.message ?? t('error'), {
        position: 'top-right',
        richColors: true,
      })
    },
  })

  async function persistStepOrder(reorderedSteps: StepType[]) {
    await stepApi('reorder', 'post', {
      data: {
        steps: reorderedSteps.map((step, index) => ({
          id: step?.step_id,
          priority: index + 1,
        })),
      },
    })
  }

  const { mutate: saveStepOrder } = useMutation({
    mutationKey: ['save-step-order', courseId, currActive?.topic_id],
    mutationFn: async ({ reorderedSteps }: { reorderedSteps: StepType[]; previousSteps: StepType[] }) => {
      await persistStepOrder(reorderedSteps)
    },
    onMutate: () => {
      stepLoadingSignal((draft) => {
        draft.reorderLoading = true
      })
    },
    onSuccess: async () => {
      await queryClient.refetchQueries({
        queryKey: courseInfoQuery({ id: courseId }).queryKey,
      })
      stepLoadingSignal((draft) => {
        draft.reorderLoading = false
      })
      toast.success(t('stepOrderSaved') ?? 'Step order saved successfully', {
        position: 'top-right',
        richColors: true,
      })
    },
    onError: (error, variables) => {
      setValue(stepsPath, variables.previousSteps, { shouldDirty: true, shouldTouch: true })
      stepLoadingSignal((draft) => {
        draft.reorderLoading = false
      })
      toast.error(error.message ?? t('error'), {
        position: 'top-right',
        richColors: true,
      })
    },
  })

  const { mutate: duplicateStep } = useMutation({
    mutationKey: ['duplicate-step', courseId, currActive?.topic_id],
    mutationFn: async (stepIdx: number): Promise<{ duplicatedStepId?: number }> => {
      const formData = getValues()
      const currentSteps = formData.chapters?.[currChapterIdx]?.topics?.[currTopicIdx]?.steps || []
      const sourceStep = currentSteps[stepIdx]

      if (!sourceStep) {
        throw new Error(t('error'))
      }

      const duplicatedStep = cloneStepForDuplicate(sourceStep)

      if (sourceStep.type === 'QUIZ') {
        const topicId = sourceStep.topic_id || getCurrentTopicId()
        const insertPriority = currentSteps.length + 1
        const createStepResponse = await stepApi('', 'post', {
          data: mapStepPayload({ ...duplicatedStep, questions: [] }, topicId, insertPriority),
        })
        const newStepId = createStepResponse?.data?.id

        if (!newStepId) {
          throw new Error(t('error'))
        }

        await Promise.all(
          (duplicatedStep.questions || []).map((question, questionIdx) =>
            questionApi('', 'post', {
              data: {
                priority: question.priority ?? questionIdx + 1,
                difficulty: question.difficulty || 'EASY',
                explanation_video: question.explanation_video?.[0]?.src,
                id: question.question_id,
                options:
                  question.options?.map((option, optionIdx) => ({
                    text: option?.text || '',
                    id: option?.option_id,
                    correct: !!option?.correct,
                    priority: option.priority ?? optionIdx + 1,
                  })) || [],
                step_id: newStepId,
                text: question.text || '',
                type: question.type?.value,
              },
            }),
          ),
        )

        return { duplicatedStepId: newStepId }
      }

      const topicId = sourceStep.topic_id || getCurrentTopicId()
      const insertPriority = currentSteps.length + 1
      const createStepResponse = await stepApi('', 'post', {
        data: mapStepPayload(duplicatedStep, topicId, insertPriority),
      })
      const newStepId = createStepResponse?.data?.id

      if (!newStepId) {
        throw new Error(t('error'))
      }

      return { duplicatedStepId: newStepId }
    },
    onSuccess: async (res) => {
      await queryClient.refetchQueries({
        queryKey: courseInfoQuery({ id: courseId }).queryKey,
      })

      const duplicatedStepId = res?.duplicatedStepId

      if (duplicatedStepId) {
        await courseApi('edit-progress/', 'post', {
          data: {
            ...currActive,
            step_id: duplicatedStepId,
          },
        })

        await queryClient.refetchQueries({
          queryKey: courseInfoQuery({ id: courseId }).queryKey,
        })
      }

      toast.success(t('stepDuplicatedSuccessfully'), {
        position: 'top-right',
        richColors: true,
      })

      stepLoadingSignal((draft) => {
        draft.stepContentLoading = false
      })
    },
    onError: (error) => {
      toast.error(error.message ?? t('error'), {
        position: 'top-right',
        richColors: true,
      })

      stepLoadingSignal((draft) => {
        draft.stepContentLoading = false
      })
    },
  })

  /**
   * Switch to a different step
   * Saves current form data, updates edit progress, and switches the active tab
   */
  function setCurrStep(id: string) {
    if (stepLoadingSignal.getValue().reorderLoading) return

    stepLoadingSignal((draft) => {
      draft.stepContentLoading = true
    })

    saveAction(getValues(), {
      onSuccess() {
        courseApi('edit-progress/', 'post', {
          data: {
            ...currActive,
            step_id: id,
          },
        }).then(async () => {
          await queryClient
            .refetchQueries({
              queryKey: courseInfoQuery({ id: courseId }).queryKey,
            })
            .finally(() => {
              stepLoadingSignal((draft) => {
                draft.stepContentLoading = false
              })
            })
        })
      },
      onError: (error) => {
        toast.error(error.message ?? t('error'), {
          position: 'top-right',
          richColors: true,
        })
        stepLoadingSignal((draft) => {
          draft.stepContentLoading = false
        })
      },
    })
  }

  function handleStepDragEnd(event: DragEndEvent) {
    if (stepLoadingSignal.getValue().reorderLoading) return

    const { active, over } = event
    if (!over || active.id === over.id) return

    const currentFormSteps = getValues(stepsPath) || []

    const oldIndex = currentFormSteps.findIndex((step) => String(step?.step_id ?? '') === String(active.id))
    const newIndex = currentFormSteps.findIndex((step) => String(step?.step_id ?? '') === String(over.id))

    if (oldIndex < 0 || newIndex < 0) return

    const reordered = [...currentFormSteps]
    const [movedItem] = reordered.splice(oldIndex, 1)
    reordered.splice(newIndex, 0, movedItem)

    const withUpdatedPriority = reordered.map((step, index) => ({
      ...step,
      priority: index + 1,
    }))
    const previousSteps = currentFormSteps.map((step) => ({ ...step }))

    setValue(stepsPath, withUpdatedPriority, { shouldDirty: true, shouldTouch: true })

    saveStepOrder({ reorderedSteps: withUpdatedPriority, previousSteps })
  }

  function handleDuplicateStep(stepIdx: number) {
    stepLoadingSignal((draft) => {
      draft.stepContentLoading = true
    })

    saveCurrentCourseDraft(() => {
      duplicateStep(stepIdx)
    })
  }

  return (
    <Tabs
      value={currActive?.step_id?.toString()}
      onValueChange={setCurrStep}
      className='flex flex-col gap-[--space-x4]'
    >
      {/* Tabs list with step icons */}
      <TabsList className='flex flex-wrap items-start gap-x-[--space-1] gap-y-[--space-x2]'>
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          modifiers={[restrictToHorizontalAxis]}
          onDragEnd={handleStepDragEnd}
        >
          <SortableContext items={steps.map((step) => String(step?.step_id || ''))} strategy={rectSortingStrategy}>
            {/* Render existing steps as tabs */}
            {steps.map((step) => {
              const currStep = currActive?.step_id && step?.step_id && step?.step_id === currActive?.step_id

              return (
                <SortableStepTab
                  key={step?.step_id}
                  step={step}
                  isCurrent={!!currStep}
                  disabled={stepLoadingSignal.getValue().reorderLoading}
                />
              )
            })}
          </SortableContext>
        </DndContext>

        {/* Add step dropdown menu */}
        <div className={cn('shrink-0', steps.length > 0 && 'ml-[--space-x4]')}>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className='flex flex-col gap-[--space-0-5]'>
                {/*<span className='base-caption-1 text-center text-[--foreground-muted]'>&nbsp;</span>*/}

                <SignalConsumer signal={stepLoadingSignal}>
                  {({ value: { addStepLoading, reorderLoading } }) => {
                    return (
                      <FunctionButton
                        className='mt-[22px]'
                        variant='primary'
                        loading={addStepLoading || reorderLoading}
                        disabled={reorderLoading}
                        leftContent={<Add variant='Bold' />}
                      >
                        {t('addStep')}
                      </FunctionButton>
                    )
                  }}
                </SignalConsumer>
              </div>
            </DropdownMenuTrigger>

            <DropdownMenuContent className='min-w-[125px]' side='bottom' sideOffset={8} align='start'>
              {/* Text step option */}
              <DropdownMenuItem
                onSelect={(e) => {
                  e.stopPropagation()
                  e.preventDefault()

                  stepLoadingSignal((draft) => {
                    draft.addStepLoading = true
                    draft.stepContentLoading = true
                  })

                  saveCurrentCourseDraft(() => {
                    addStep({ type: 'TEXT', questions: [], title: '' })
                  })
                }}
              >
                {t('text')}
              </DropdownMenuItem>
              {/* Video step option */}
              <DropdownMenuItem
                onSelect={(e) => {
                  e.stopPropagation()
                  e.preventDefault()

                  stepLoadingSignal((draft) => {
                    draft.addStepLoading = true
                    draft.stepContentLoading = true
                  })

                  saveCurrentCourseDraft(() => {
                    addStep({ type: 'VIDEO', questions: [], title: '' })
                  })
                }}
              >
                {t('video')}
              </DropdownMenuItem>

              {/* Quiz step option */}
              <DropdownMenuItem
                onSelect={(e) => {
                  e.stopPropagation()
                  e.preventDefault()

                  stepLoadingSignal((draft) => {
                    draft.addStepLoading = true
                    draft.stepContentLoading = true
                  })

                  saveCurrentCourseDraft(() => {
                    addStep({ type: 'QUIZ', questions: [], title: '' })
                  })
                }}
              >
                {t('quiz')}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </TabsList>

      {/* Render step content based on selected tab */}
      {steps.map((step, stepIdx) => {
        const StepComponent = stepComponentMap[step?.type || 'TEXT']
        const stepId = step?.step_id?.toString() || ''

        return (
          <TabsContent key={stepId} value={stepId} className='py-[--space-x4]'>
            <SignalConsumer signal={stepLoadingSignal}>
              {({ value: { stepContentLoading } }) => {
                // Render the appropriate step component (TextStep, VideoStep, or QuizStep)
                return stepContentLoading ? (
                  <div className='flex h-full items-center justify-center'>
                    <MainPendingComponent />
                  </div>
                ) : (
                  <StepComponent
                    stepId={+stepId}
                    stepIdx={stepIdx}
                    stepNumber={step.priority || 0}
                    onDuplicate={handleDuplicateStep}
                    onRemove={removeStep}
                  />
                )
              }}
            </SignalConsumer>
          </TabsContent>
        )
      })}
    </Tabs>
  )
}
