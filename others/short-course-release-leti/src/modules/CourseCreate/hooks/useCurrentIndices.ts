import { useContext, useMemo } from 'react'
import { CourseCreateCtx } from '@/layouts/Root/layouts/Authorized/layouts/Teacher/layouts/CourseCreate/pages/CreatedCourseLayoutPage'

/**
 * Custom hook to get current chapter, topic, and step indices based on edit progress
 * Prevents duplicate index calculation logic across components
 */
export function useCurrentIndices() {
  const { courseInfoData } = useContext(CourseCreateCtx)
  const currActive = courseInfoData?.edit_progress

  const currChapterIdx = useMemo(() => {
    const index = courseInfoData?.chapters?.findIndex((chapter) => chapter.id === currActive?.chapter_id) ?? -1
    return index >= 0 ? index : 0
  }, [courseInfoData?.chapters, currActive?.chapter_id])

  const currTopicIdx = useMemo(() => {
    const index =
      courseInfoData?.chapters?.[currChapterIdx]?.topics?.findIndex((topic) => topic.id === currActive?.topic_id) ?? -1
    return index >= 0 ? index : 0
  }, [courseInfoData?.chapters, currChapterIdx, currActive?.topic_id])

  const currStepIdx = useMemo(() => {
    const index =
      courseInfoData?.chapters?.[currChapterIdx]?.topics?.[currTopicIdx]?.steps?.findIndex(
        (step) => step.id === currActive?.step_id,
      ) ?? -1
    return index >= 0 ? index : 0
  }, [courseInfoData?.chapters, currChapterIdx, currTopicIdx, currActive?.step_id])

  return {
    currChapterIdx,
    currTopicIdx,
    currStepIdx,
    currActive,
  }
}
