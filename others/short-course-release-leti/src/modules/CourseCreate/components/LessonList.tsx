import { Fragment, useContext, useState } from 'react'
import { Controller, useFieldArray, useFormContext } from 'react-hook-form'
import {
  Button,
  ButtonIcon,
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  InputField,
} from '@/new_components'
import { CourseCreateCtx } from '@/layouts/Root/layouts/Authorized/layouts/Teacher/layouts/CourseCreate/pages/CreatedCourseLayoutPage'
import { topicApi } from '@/modules/Topic/api'
import { toast } from 'sonner'
import { queryClient } from '@/utils'
import { courseApi, courseInfoQuery } from '@/modules/Course/api'
import { getRouteApi } from '@tanstack/react-router'
import { ChapterType, CourseCreateFormType, TopicType } from '../constants/type'
import { transformCourseDataForAPI } from '../utils/transformCourseData'
import { useMutation } from '@tanstack/react-query'
import { useSignal } from '@/hooks'
import { SignalConsumer } from '@/components'
import { useTranslation } from 'react-i18next'
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { restrictToVerticalAxis } from '@dnd-kit/modifiers'
import { ArrowUpDown, EllipsisVertical, GripVertical, Trash } from 'lucide-react'
import TransferTopicDialog from './dialogs/TransferTopicDialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/new_components/core/AlertDialog/AlertDialog'

// CHANGED: Updated route path to reflect new PublicLayout hierarchy
const route = getRouteApi('/authorizedLayout/teacherLayout/course/create/$id/createdCourseLayout/curriculum')

type LessonListProps = {
  chapterIdx: number
  chapter: ChapterType
}

type SortableLessonItemProps = {
  topic: TopicType & { id: string }
  topicIdx: number
  chapterIdx: number
  chapter: ChapterType
  courseId: string
  control: any
  handleDelete: (topic_id: number) => void
}

function SortableLessonItem({
  topic,
  topicIdx,
  chapterIdx,
  chapter,
  courseId,
  control,
  handleDelete,
}: SortableLessonItemProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: topic.id,
  })
  const { t } = useTranslation()
  const navigate = route.useNavigate()
  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.85 : 1,
  }

  const transferTopicDialogSignal = useSignal<{ state: boolean; chapter: ChapterType | null; topic: TopicType | null }>(
    {
      state: false,
      chapter: null,
      topic: null,
    },
  )

  return (
    <Fragment>
      <div ref={setNodeRef} style={style} className='flex items-start gap-[--space-x3]'>
        <div className='shrink-0'>
          <ButtonIcon
            {...attributes}
            {...listeners}
            className='w-[--size-24] cursor-grab text-[--neutral-muted]'
            size='lg'
            variant='ghost-neutral'
            icon={<GripVertical />}
          />
        </div>

        <div className='flex-grow'>
          <Controller
            control={control}
            name={`chapters.${chapterIdx}.topics.${topicIdx}.title`}
            render={({ field }) => (
              <InputField
                {...field}
                size='lg'
                bordered
                label={`${t('lesson')} ${chapterIdx + 1}.${topicIdx + 1}`}
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => e.stopPropagation()}
              />
            )}
          />
        </div>

        <div className='flex shrink-0 items-center justify-end gap-[--space-x3]'>
          <Button
            size='lg'
            variant='outline-neutral'
            onClick={async () => {
              await courseApi('edit-progress/', 'post', {
                data: {
                  course_id: courseId,
                  chapter_id: chapter?.chapter_id ?? 0,
                  topic_id: topic?.topic_id ?? 0,
                  step_id: topic?.steps?.[0]?.step_id ?? 0,
                },
              })
              await queryClient.invalidateQueries({
                queryKey: courseInfoQuery({ id: courseId }).queryKey,
              })
              navigate({
                to: '/course/create/$id/chapter',
                params: {
                  id: courseId,
                },
              })
            }}
          >
            {t('goToLesson')}
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <ButtonIcon className='w-[--size-24]' size='lg' variant='ghost-neutral' icon={<EllipsisVertical />} />
            </DropdownMenuTrigger>
            <DropdownMenuContent className='p-0' align='end'>
              <DropdownMenuGroup className='p-[--space-1]'>
                <DropdownMenuItem
                  className='[&_svg]:size-[--size-20]'
                  onSelect={(e) => {
                    e.stopPropagation()
                    transferTopicDialogSignal((draft) => {
                      draft.state = true
                      draft.chapter = chapter
                      draft.topic = topic
                    })
                  }}
                >
                  <ArrowUpDown />
                  <span>{t('transfer')}</span>
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator wrapperClassName='py-0' />
              <DropdownMenuGroup className='p-[--space-1]'>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <DropdownMenuItem className='[&_svg]:size-[--size-20]' onSelect={(e) => e.preventDefault()}>
                      <Trash />
                      <span>{t('delete')}</span>
                    </DropdownMenuItem>
                  </AlertDialogTrigger>

                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>{t('areYouAbsolutelySure')}</AlertDialogTitle>
                    </AlertDialogHeader>

                    <AlertDialogFooter>
                      <AlertDialogCancel>{t('cancel')}</AlertDialogCancel>
                      <AlertDialogAction onClick={() => handleDelete(topic?.topic_id ?? 0)}>{t('delete')}</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <TransferTopicDialog signal={transferTopicDialogSignal} />
    </Fragment>
  )
}

export default function LessonList({ chapterIdx, chapter }: LessonListProps) {
  const { t } = useTranslation()
  const ctx = useContext(CourseCreateCtx)
  const courseId = ctx.id
  const courseInfoData = ctx.courseInfoData!
  const { control, getValues } = useFormContext<CourseCreateFormType>()
  const {
    fields: topicFields,
    append: appendLesson,
    move,
  } = useFieldArray({
    control,
    name: `chapters.${chapterIdx}.topics`,
  })

  const addLessonLoadingSignal = useSignal(false)
  const [newLessonTitle, setNewLessonTitle] = useState('')

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    }),
  )

  const { mutate: saveAction } = useMutation({
    mutationKey: courseInfoQuery({ id: courseId }).queryKey,
    mutationFn: (data: CourseCreateFormType) => {
      addLessonLoadingSignal.value = true
      return courseApi('details', 'post', {
        data: transformCourseDataForAPI(data, courseId),
      })
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: courseInfoQuery({ id: courseId }).queryKey,
      })

      handleCreateLesson()
    },
    onError: (error) => {
      addLessonLoadingSignal.value = false
      toast.error(error.message ?? 'Error!', {
        position: 'top-right',
        richColors: true,
      })
    },
  })

  const { mutate: saveLessonOrder } = useMutation({
    mutationKey: ['save-lesson-order', courseId, chapterIdx],
    mutationFn: (data: CourseCreateFormType) => {
      return courseApi('details', 'post', {
        data: transformCourseDataForAPI(data, courseId),
      })
    },
    onSuccess: () => {
      toast.success(t('lessonOrderSaved') ?? 'Lesson order saved successfully', {
        position: 'top-right',
        richColors: true,
      })
    },
    onError: (error) => {
      toast.error(error.message ?? t('error'), {
        position: 'top-right',
        richColors: true,
      })
    },
  })

  const handleCreateLesson = () => {
    if (!newLessonTitle.trim()) {
      addLessonLoadingSignal.value = false
      return
    }

    topicApi('', 'post', {
      data: {
        title: newLessonTitle.trim(),
        chapter_id: chapter?.chapter_id,
      },
    })
      .then((res) => {
        if (res.status === 200) {
          appendLesson({ title: newLessonTitle.trim(), steps: [] })
          setNewLessonTitle('')
          queryClient.invalidateQueries({
            queryKey: courseInfoQuery({ id: courseId }).queryKey,
          })
          toast.success(t('lessonCreatedSuccessfully'), {
            position: 'top-right',
            richColors: true,
          })
          addLessonLoadingSignal.value = false
        }
      })
      .catch((error) => {
        toast.error(error.message ?? t('error'), {
          position: 'top-right',
          richColors: true,
        })
        addLessonLoadingSignal.value = false
      })
  }

  function handleDelete(topic_id: number) {
    topicApi('{id}', 'delete', {
      pathParams: { id: topic_id },
    })
      .then((res) => {
        if (res.status === 200) {
          queryClient.invalidateQueries({
            queryKey: courseInfoQuery({ id: courseId }).queryKey,
          })
          toast.success(t('lessonRemovedSuccessfully'), {
            position: 'top-right',
            richColors: true,
          })
        }
      })
      .catch((error) => {
        toast.error(error.message ?? t('error'), {
          position: 'top-right',
          richColors: true,
        })
      })
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (over && active.id !== over.id) {
      const oldIndex = topicFields.findIndex((field) => field.id === active.id)
      const newIndex = topicFields.findIndex((field) => field.id === over.id)

      move(oldIndex, newIndex)

      const formData = getValues()
      saveLessonOrder(formData)
    }
  }

  return (
    <div className='lessons-info flex flex-col gap-[--space-x4]'>
      <div className='flex items-center justify-between gap-[--space-x2]'>
        <h2 className='base-headline-1 text-[--foreground-default]'>{t('lessons')}</h2>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        modifiers={[restrictToVerticalAxis]}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={topicFields.map((field) => field.id)} strategy={verticalListSortingStrategy}>
          <div className='lessons-list flex flex-col gap-[--space-x3]'>
            {topicFields.map((topic, topicIdx) => (
              <SortableLessonItem
                key={topic.id}
                topic={topic}
                topicIdx={topicIdx}
                chapterIdx={chapterIdx}
                chapter={chapter}
                courseId={courseId}
                control={control}
                handleDelete={handleDelete}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <div className='flex items-start gap-[--space-x3] pt-[--space-x4]'>
        <div className='flex-grow'>
          <InputField
            value={newLessonTitle}
            onChange={(v) => setNewLessonTitle(String(v))}
            size='lg'
            bordered
            label={t('title')}
          />
        </div>

        <SignalConsumer signal={addLessonLoadingSignal}>
          {({ value }) => {
            return (
              <div className='flex shrink-0 items-center justify-end gap-[--space-x3]'>
                <Button
                  loading={value}
                  size='lg'
                  variant='secondary-accent'
                  disabled={!chapter || !newLessonTitle.trim()}
                  block
                  onClick={() => saveAction(getValues())}
                >
                  {t('createLesson')}
                </Button>
              </div>
            )
          }}
        </SignalConsumer>
      </div>
    </div>
  )
}
