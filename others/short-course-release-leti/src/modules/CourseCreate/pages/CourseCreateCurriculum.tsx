import { Button, ButtonIcon, InputField, TextareaField } from '@new_components'
import { Plus } from 'lucide-react'
import { Controller, useFieldArray, useFormContext } from 'react-hook-form'
import { useContext, useEffect, useRef } from 'react'
import { Trash } from 'iconsax-react'
import { useMutation } from '@tanstack/react-query'
import { chapterAllInfoQuery, chapterApi } from '@/modules/Chapter/api'
import { useSignal } from '@/hooks'
import { toast } from 'sonner'
import { queryClient } from '@/utils'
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
import { SignalConsumer } from '@/components'
import { CourseCreateCtx } from '@/layouts/Root/layouts/Authorized/layouts/Teacher/layouts/CourseCreate/pages/CreatedCourseLayoutPage'
import { courseInfoQuery } from '@/modules/Course/api'
import LessonList from '../components/LessonList'
import { CourseCreateFormType } from '../constants/type'
import { isEmpty } from 'ramda'
import { useTranslation } from 'react-i18next'

/**
 * CourseCreateCurriculum component
 * Manages the curriculum page where instructors can create and organize course chapters
 *
 * Features:
 * - Auto-creates first chapter for new courses
 * - Add/remove chapters dynamically
 * - Manage lessons within each chapter
 * - Auto-scroll to newly added chapters
 */
export default function CourseCreateCurriculum() {
  const { t } = useTranslation()
  // Get course ID and info from context
  const { id, courseInfoData } = useContext(CourseCreateCtx)

  // React Hook Form context for managing form state
  const { control, handleSubmit, getValues } = useFormContext<CourseCreateFormType>()

  // Loading state signals for add/remove operations
  const addChapterLoadingSignal = useSignal(false)
  const removeChapterLoadingSignal = useSignal(false)

  // Refs for auto-scrolling to newly added chapters
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([])

  // Track whether first chapter has been auto-created to prevent duplicate creation
  const hasAutoCreatedFirstChapter = useRef(false)

  // Field array for managing chapters dynamically
  const { fields: chapterFields } = useFieldArray({
    control,
    name: 'chapters',
  })

  /**
   * Mutation for adding a new chapter
   * Handles both first chapter creation and subsequent additions
   */
  const { mutate: addChapter } = useMutation({
    mutationKey: chapterAllInfoQuery({ course_id: id }).queryKey,
    mutationFn: (data: CourseCreateFormType) => {
      addChapterLoadingSignal.value = true

      return chapterApi('', 'post', {
        data: isEmpty(data.chapters)
          ? // First chapter: Create with placeholder text
            [
              {
                title: t('firstChapterEditMe'),
                description: '',
                priority: 1,
                course_id: id,
              },
            ]
          : // Subsequent chapters: Save existing chapters + add new empty one
            [
              ...data.chapters.map((chapter) => {
                return {
                  title: chapter.title,
                  description: chapter.description,
                  priority: chapter.priority,
                  id: chapter.chapter_id,
                  course_id: id,
                }
              }),
              {
                title: t('chapter'),
                description: '',
                priority: data.chapters.length + 1,
                course_id: id,
              },
            ],
      })
    },
    onSuccess: async () => {
      // Refetch course data to get updated chapters
      await queryClient.invalidateQueries({
        queryKey: courseInfoQuery({ id }).queryKey,
      })

      toast.success(t('chapterSavedSuccessfully'), {
        position: 'top-right',
        richColors: true,
      })
      addChapterLoadingSignal.value = false
    },
    onError: (error) => {
      toast.error(error.message ?? t('error'), {
        position: 'top-right',
        richColors: true,
      })
      addChapterLoadingSignal.value = false
    },
  })

  /**
   * Mutation for removing a chapter
   * Only available when there are multiple chapters (at least 1 must remain)
   */
  const { mutate: removeChapterAction } = useMutation({
    mutationKey: chapterAllInfoQuery({ course_id: id }).queryKey,
    mutationFn: ({ id }: { id: number }) => {
      removeChapterLoadingSignal.value = true
      return chapterApi('{id}', 'delete', { pathParams: { id } })
    },
    onSuccess: async () => {
      // Refetch course data to update the chapters list
      await queryClient.invalidateQueries({
        queryKey: courseInfoQuery({ id }).queryKey,
      })

      toast.success(t('chapterRemovedSuccessfully'), {
        position: 'top-right',
        richColors: true,
      })
      removeChapterLoadingSignal.value = false
    },
    onError: (error) => {
      toast.error(error.message ?? t('error'), {
        position: 'top-right',
        richColors: true,
      })
      removeChapterLoadingSignal.value = false
    },
  })

  /**
   * Auto-create first chapter when course is newly created (has no chapters)
   * Runs once when course data is loaded and chapters array is empty
   */
  useEffect(() => {
    // Check if course data is loaded and has no chapters
    const hasNoChapters = courseInfoData?.chapters?.length === 0

    // Only create first chapter once and if there are no existing chapters
    if (hasNoChapters && !hasAutoCreatedFirstChapter.current) {
      hasAutoCreatedFirstChapter.current = true

      // Get current form values and trigger chapter creation
      const formData = getValues()
      addChapter(formData)
    }
  }, [courseInfoData?.chapters?.length, addChapter, getValues])

  /**
   * Auto-scroll to newly added chapter
   * Smoothly scrolls the last chapter into view when a new one is added
   */

  //useEffect(() => {
  //  if (chapterFields.length > 0) {
  //    const lastIndex = chapterFields.length - 1
  //    const lastRef = chapterRefs.current[lastIndex]

  //    if (lastRef) {
  //      lastRef.scrollIntoView({
  //        behavior: 'smooth',
  //        block: 'start',
  //      })
  //    }
  //  }
  //}, [chapterFields.length])

  return (
    <div className='container-720'>
      {/* Page title */}
      <div className='page-title flex flex-col pb-[--space-x4] pt-[--space-x8]'>
        <h1 className='base-accent-title-2 text-[--foreground-default]'>{t('curriculum')}</h1>
      </div>

      <div className='page-content flex flex-col'>
        {/* Render all chapters */}
        {chapterFields.map((chapter, chapterIndex) => (
          <div
            key={chapter.id}
            ref={(el) => (chapterRefs.current[chapterIndex] = el)}
            className='flex flex-col py-[--space-x2-5]'
          >
            <div className='flex flex-col gap-[--space-x6] rounded-lg border-2 border-[--border-muted] bg-[--background-surface-1] px-[--space-x5] pb-[--space-x8] pt-[--space-x5]'>
              {/* Chapter header with title, description, and delete button */}
              <div className='chapter-info flex flex-col gap-[--space-x3]'>
                <div className='flex items-center justify-between gap-[--space-x2]'>
                  <h2 className='base-headline-1 text-[--foreground-default]'>
                    {t('chapter')} - {chapterIndex + 1}
                  </h2>

                  {/* Delete button - only shown when there are multiple chapters */}
                  {chapterFields.length > 1 && chapter?.chapter_id && (
                    <SignalConsumer signal={removeChapterLoadingSignal}>
                      {({ value: loading }) => (
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <ButtonIcon disabled={loading} variant='secondary-neutral' icon={<Trash />} size='md' />
                          </AlertDialogTrigger>

                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>{t('areYouAbsolutelySure')}</AlertDialogTitle>
                            </AlertDialogHeader>

                            <AlertDialogFooter>
                              <AlertDialogCancel>{t('cancel')}</AlertDialogCancel>
                              <AlertDialogAction onClick={() => removeChapterAction({ id: +(chapter?.chapter_id || 0) })}>
                                {t('delete')}
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      )}
                    </SignalConsumer>
                  )}
                </div>

                {/* Chapter title input */}
                <Controller
                  control={control}
                  name={`chapters.${chapterIndex}.title`}
                  render={({ field }) => <InputField {...field} size='lg' bordered label={t('title')} />}
                />

                {/* Chapter description textarea */}
                <Controller
                  control={control}
                  name={`chapters.${chapterIndex}.description`}
                  render={({ field }) => <TextareaField {...field} size='lg' label={t('description')} />}
                />
              </div>

              {/* Lessons/Topics list for this chapter */}
              <LessonList chapterIdx={chapterIndex} chapter={chapter} />
            </div>
          </div>
        ))}

        {/* Add chapter button */}
        <div className='flex gap-[--space-x2] pb-[--space-x10] pt-[--space-x2-5]'>
          <SignalConsumer signal={addChapterLoadingSignal}>
            {({ value: loading }) => (
              <Button
                loading={loading}
                leftContent={<Plus />}
                size='lg'
                variant='outline-accent'
                onClick={handleSubmit((data) => addChapter(data))}
              >
                {t('addChapter')}
              </Button>
            )}
          </SignalConsumer>
        </div>
      </div>
    </div>
  )
}
