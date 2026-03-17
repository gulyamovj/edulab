import { Target } from '@/hooks'
import { SingleSelectOption } from '@/new_components'
import { Option } from '@/new_components/core/SelectField/SelectField'
import { definitions } from '@/types/schema'

export type StepComponentProps = {
  stepId: number
  stepNumber: number
  stepIdx: number
  onRemove: (id: number) => void
  onDuplicate: (stepIdx: number) => void
}

export type QuestionOptionType = {
  option_id?: number
  text?: string
  correct?: boolean
  priority?: number
}

export type QuestionType = {
  difficulty?: string
  question_id?: number
  explanation_video?: definitions['MediaDTO'][]
  priority?: number
  // index?: number
  // number?: number
  options: QuestionOptionType[]
  status?: string
  step_id?: number
  text?: string
  type: Option | null
  correct_options: string | string[]
}

export type StepType = {
  attachments?: definitions['MediaDTO'][]
  description?: string
  step_id?: number
  priority?: number
  title?: string
  text?: string
  video_file?: definitions['MediaDTO'][]
  topic_id?: number
  type?: 'OTHER' | 'QUIZ' | 'SCORM' | 'TEXT' | 'VIDEO'
  questions: QuestionType[]
}

export type TopicType = {
  description?: string
  topic_id?: number
  priority?: number
  title?: string
  steps: StepType[]
}

export type ChapterType = {
  description?: string
  chapter_id?: number
  priority?: number
  title?: string
  topics: TopicType[]
}

export type CourseCreateFormType = {
  course_thumbnail: definitions['MediaDTO'] | null
  course_preview_video: definitions['MediaDTO'] | null
  title: string
  category: SingleSelectOption<number> | null
  short_description: string
  language: SingleSelectOption<number> | null
  level: SingleSelectOption<number> | null
  completion_time: string
  what_will_learn: string[] | null
  skills: SingleSelectOption<number>[] | null
  about_course: string
  authors: (SingleSelectOption<number> & { src?: string })[] | null
  co_authors: (SingleSelectOption<number> & { src?: string })[] | null
  chapters: ChapterType[]
  quiz_question?: string
  quiz_answers?: { answer_text: string; is_correct: boolean }[]
}

export type CourseCreateCtxType = {
  id: string
  courseInfoData?: definitions['CourseFullInfoDTO'] | null
  saveLoadingSignal: Target<{ saveLoading: boolean }> | null
  // editorFieldInitialContentSignal: Target<string> | null
  courseInfoLoading: boolean
}

// export type CurrChapterSignalType = {
//   currChapterIdx: number
//   currTopicIdx: number
//   currChapter: definitions['ChapterWithTopicInfoDTO'] | null
//   currTopic: definitions['TopicForLearningInfoDTO'] | null
// }
