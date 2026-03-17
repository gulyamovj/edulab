import { useSignal } from '@/hooks'
import { courseApi, courseInfoQuery } from '@/modules/Course/api'
import FloatingPanel from '@/modules/CourseCreate/components/FloatingPanel'
import { CourseCreateCtxType, CourseCreateFormType } from '@/modules/CourseCreate/constants/type'
import { transformCourseDataForAPI } from '@/modules/CourseCreate/utils/transformCourseData'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { getRouteApi, Outlet } from '@tanstack/react-router'
import { isEmpty } from 'ramda'
import { createContext, useEffect, useRef } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { toast } from 'sonner'

// CHANGED: Updated route path to reflect new PublicLayout hierarchy
const route = getRouteApi('/authorizedLayout/teacherLayout/course/create/$id')

const defaultValues: CourseCreateFormType = {
  course_thumbnail: null,
  course_preview_video: null,
  title: '',
  category: null,
  short_description: '',
  language: null,
  level: null,
  completion_time: '',
  what_will_learn: [''],
  skills: null,
  about_course: '',
  authors: null,
  co_authors: null,
  chapters: [
    {
      priority: 1,
      title: '',
      description: '',
      topics: [],
    },
  ],
}

export const CourseCreateCtx = createContext<CourseCreateCtxType>({
  id: '',
  courseInfoData: null,
  saveLoadingSignal: null,
  // editorFieldInitialContentSignal: null,
  courseInfoLoading: false,
})

export default function CreatedCourseLayoutPage() {
  const { id } = route.useParams()
  const formMethods = useForm<CourseCreateFormType>({
    defaultValues,
  })
  const queryClient = useQueryClient()
  const initializedCourseIdRef = useRef<string | null>(null)
  const courseSnapshotRef = useRef<string>('')
  const { data: courseInfoData, isSuccess, isLoading } = useQuery(courseInfoQuery({ id }))

  const saveLoadingSignal = useSignal<{ saveLoading: boolean }>({
    saveLoading: false,
  })

  // Set initial values for the form fields when data is loaded
  useEffect(() => {
    const courseSnapshot = JSON.stringify({
      title: courseInfoData?.title ?? '',
      category_id: courseInfoData?.category?.id ?? 0,
      short_description: courseInfoData?.short_description ?? '',
      language: courseInfoData?.language?.value ?? '',
      level: courseInfoData?.level?.value ?? '',
      completion_time: courseInfoData?.time_to_complete ?? '',
      what_will_learn: courseInfoData?.what_will_learn ?? [],
      skills: (courseInfoData?.skills ?? []).map((skill) => ({
        label: skill?.label ?? '',
        value: skill?.value ?? '',
      })),
      about_course: courseInfoData?.about_course ?? '',
      author_ids: (courseInfoData?.authors ?? []).map((author) => author?.user_id ?? 0),
      co_author_ids: (courseInfoData?.co_authors ?? []).map((author) => author?.user_id ?? 0),
      chapters: (courseInfoData?.chapters ?? []).map((chapter) => ({
        id: chapter?.id ?? 0,
        priority: chapter?.priority ?? 0,
        topics: (chapter?.topics ?? []).map((topic) => ({
          id: topic?.id ?? 0,
          priority: topic?.priority ?? 0,
          steps: (topic?.steps ?? []).map((step) => ({
            id: step?.id ?? 0,
            priority: step?.priority ?? 0,
            questions: (step?.questions ?? []).map((question) => ({
              id: question?.id ?? 0,
              priority: question?.priority ?? 0,
              text: question?.text ?? '',
              type: question?.type?.value ?? '',
              options: (question?.options ?? []).map((option) => ({
                id: option?.id ?? 0,
                priority: option?.priority ?? 0,
                text: option?.text ?? '',
                correct: !!option?.correct,
              })),
            })),
          })),
        })),
      })),
    })
    const shouldInitialize = initializedCourseIdRef.current !== id
    const courseChanged = courseSnapshotRef.current !== courseSnapshot

    if (courseInfoData && (shouldInitialize || courseChanged)) {
      formMethods.reset({
        about_course: courseInfoData?.about_course ?? '',
        course_thumbnail: courseInfoData?.cover_image,
        course_preview_video: courseInfoData?.preview_video,
        title: courseInfoData?.title ?? '',
        category: courseInfoData?.category
          ? {
              label: courseInfoData?.category?.title ?? '',
              value: courseInfoData?.category?.id ?? 0,
            }
          : null,
        short_description: courseInfoData?.short_description ?? '',
        language: courseInfoData?.language ? courseInfoData.language : null,
        level: courseInfoData?.level ? courseInfoData.level : null,
        completion_time: courseInfoData?.time_to_complete || '',
        what_will_learn:
          courseInfoData?.what_will_learn && !isEmpty(courseInfoData?.what_will_learn)
            ? courseInfoData.what_will_learn
            : [''],
        skills: courseInfoData?.skills ? courseInfoData.skills : null,
        authors: courseInfoData?.authors
          ? courseInfoData?.authors.map((item) => ({
              label: `${item?.lastname ?? ''} ${item?.firstname ?? ''}`,
              value: item.user_id,
              src: item?.avatar?.url,
            }))
          : null,
        co_authors: courseInfoData?.co_authors
          ? courseInfoData?.co_authors.map((item) => ({
              label: `${item?.lastname ?? ''} ${item?.firstname ?? ''}`,
              value: item.user_id,
              src: item?.avatar?.url,
            }))
          : null,
        chapters: [
          ...(courseInfoData?.chapters ?? []).map((item) => ({
            chapter_id: item.id,
            priority: item.priority,
            title: item.title,
            description: item.description,
            topics: item?.topics?.map((topic) => ({
              topic_id: topic.id,
              title: topic.title,
              priority: topic.priority,
              steps: topic?.steps?.map((step) => ({
                attachments: step?.materials,
                description: step?.description,
                step_id: step?.id,
                priority: step.priority,
                title: step?.title,
                text: step?.text,
                video_file: step?.media ? [step?.media] : [],
                topic_id: step?.topic_id,
                type: step?.type,
                questions: (step?.questions ?? []).map((question) => {
                  const correctOptionIndex = question?.options?.findIndex((item) => item?.correct) ?? -1

                  return {
                    question_id: question?.id,
                    explanation_video: question?.explanation_video ? [question.explanation_video] : [],
                    priority: question?.priority,
                    text: question?.text,
                    type: { label: question?.type?.label ?? '', value: question?.type?.value ?? '' },
                    step_id: step?.id,
                    correct_options:
                      question?.type?.value === 'SINGLE_CHOICE'
                        ? correctOptionIndex >= 0
                          ? `${correctOptionIndex}`
                          : ''
                        : question?.options?.filter((item) => item?.correct).map((item) => `${item.priority - 1}`) ?? [],
                    options: question?.options?.map((option) => {
                      return {
                        text: option?.text,
                        option_id: option?.id,
                        correct: option.correct,
                        priority: option.priority,
                      }
                    }),
                  }
                }),
              })),
            })),
          })),
        ],
      })
      initializedCourseIdRef.current = id
      courseSnapshotRef.current = courseSnapshot
    }
  }, [courseInfoData, formMethods, id, isSuccess])

  const { mutate: saveAction } = useMutation({
    mutationKey: courseInfoQuery({ id }).queryKey,
    mutationFn: (data: CourseCreateFormType) => {
      saveLoadingSignal((draft) => {
        draft.saveLoading = true
      })

      return courseApi('details', 'post', {
        data: transformCourseDataForAPI(data, id),
      })
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: courseInfoQuery({ id }).queryKey,
      })

      toast.success('Course changes saved successfully', {
        position: 'top-right',
        richColors: true,
      })

      saveLoadingSignal((draft) => {
        draft.saveLoading = false
      })
    },
    onError: (error) => {
      toast.error(error.message ?? 'Error!', {
        position: 'top-right',
        richColors: true,
      })

      saveLoadingSignal((draft) => {
        draft.saveLoading = false
      })
    },
  })

  return (
    <CourseCreateCtx.Provider
      value={{
        id,
        courseInfoData,
        saveLoadingSignal,
        // editorFieldInitialContentSignal,
        courseInfoLoading: isLoading,
      }}
    >
      <FormProvider {...formMethods}>
        <div className='flex h-full w-full'>
          <Outlet />

          <FloatingPanel
            onSave={formMethods.handleSubmit((data) => saveAction(data))}
            loadingSignal={saveLoadingSignal}
          />
        </div>
      </FormProvider>
    </CourseCreateCtx.Provider>
  )
}
