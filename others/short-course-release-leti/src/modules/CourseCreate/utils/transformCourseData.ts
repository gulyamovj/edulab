import { CourseCreateFormType } from '../constants/type'

/**
 * Transforms form chapters data to API format
 * Handles nested chapters, topics, steps, and questions transformation
 */
export function transformChaptersForAPI(chapters: CourseCreateFormType['chapters']) {
  return (
    chapters
      ?.filter((item) => item.chapter_id && item.chapter_id !== 0)
      ?.map((item) => ({
        id: item.chapter_id,
        priority: item.priority,
        title: item.title,
        description: item.description,
        topics:
          item?.topics?.map((topic, idx) => {
            return {
              id: topic?.topic_id,
              title: topic?.title,
              description: topic?.description,
              priority: idx + 1,
              steps: topic?.steps?.map((step) => {
                return {
                  attachments: step?.attachments?.map((file) => file.src),
                  description: step?.description,
                  id: step?.step_id,
                  priority: step?.priority,
                  title: step?.title,
                  text: step?.text,
                  video_file: step?.video_file?.map((file) => file.src)?.[0],
                  topic_id: step?.topic_id,
                  type: step?.type,
                  questions: step?.questions?.map((question) => {
                    return {
                      priority: question?.priority,
                      id: question?.question_id,
                      explanation_video: question?.explanation_video?.[0]?.src,
                      text: question?.text,
                      type: question?.type?.value,
                      step_id: question?.step_id || step?.step_id,
                      difficulty: 'EASY',
                      options:
                        question?.options?.map((option, idx) => {
                          return {
                            text: option?.text,
                            id: option?.option_id,
                            correct: option?.correct,
                            priority: idx + 1,
                          }
                        }) || [],
                    }
                  }),
                }
              }),
            }
          }) || [],
      })) || []
  )
}

/**
 * Transforms complete form data to API format for course details
 */
export function transformCourseDataForAPI(
  data: CourseCreateFormType,
  courseId: string,
) {
  return {
    id: courseId,
    cover_image: data?.course_thumbnail?.src ?? '',
    preview_video: data?.course_preview_video?.src ?? '',
    title: data?.title,
    category_id: data?.category?.value,
    short_description: data?.short_description?.trim(),
    language: data?.language?.value,
    level: data?.level?.value,
    completion_time: data?.completion_time,
    what_will_learn: data?.what_will_learn,
    skills: data?.skills?.map((item) => {
      const numericValue = typeof item.value === 'number' ? item.value : Number(item.value)

      return {
        label: item.label,
        value: Number.isFinite(numericValue) ? numericValue : undefined,
      }
    }),
    about_course: data?.about_course === '<p style="margin-left: 0px;"></p>' ? '' : data?.about_course,
    author_ids: data?.authors?.map((item) => item.value),
    co_author_ids: data?.co_authors?.map((item) => item.value),
    chapters: transformChaptersForAPI(data?.chapters),
  }
}
