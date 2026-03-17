import { FunctionButton } from '@new_components'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@radix-ui/react-accordion'
import { Link, useNavigate } from '@tanstack/react-router'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn, queryClient } from '@utils'
import { useContext, useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { CourseCreateCtx } from '@/layouts/Root/layouts/Authorized/layouts/Teacher/layouts/CourseCreate/pages/CreatedCourseLayoutPage'
import { ChapterFillerCtx } from '@/layouts/Root/layouts/Authorized/layouts/Teacher/layouts/CourseCreate/pages/ChapterFillerLayout'
import { courseApi, courseInfoQuery } from '@/modules/Course/api'
import { Target } from '@/hooks'
import { toast } from 'sonner'

type Props = {
  loadingSignal: Target<{ chapterContentLoading: boolean }>
}

export default function ChapterContentSidebar({ loadingSignal }: Props) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { id: courseId } = useContext(CourseCreateCtx)
  const ctx = useContext(ChapterFillerCtx)
  const courseInfoData = queryClient.getQueryData(courseInfoQuery({ id: courseId }).queryKey)

  const chaptersData = ctx.chaptersData!
  const currActive = courseInfoData?.edit_progress
  const currChapterId = currActive?.chapter_id ?? 0

  // Controlled accordion state
  const [openChapters, setOpenChapters] = useState<string[]>([`chapter-${currChapterId}`])

  // Update open chapters when current chapter changes
  useEffect(() => {
    const chapterValue = `chapter-${currChapterId}`
    if (!openChapters.includes(chapterValue)) {
      setOpenChapters((prev) => [...prev, chapterValue])
    }
  }, [currChapterId])

  // Memoized handler to avoid recreating function on every render
  const handleTopicClick = async (chapterId: number, topicId: number, firstStepId: number) => {
    loadingSignal((draft) => {
      draft.chapterContentLoading = true
    })

    await courseApi('edit-progress/', 'post', {
      data: {
        course_id: courseId,
        chapter_id: chapterId,
        topic_id: topicId,
        step_id: firstStepId,
      },
    }).then(async () => {})

    await queryClient
      .invalidateQueries({
        queryKey: courseInfoQuery({ id: courseId }).queryKey,
      })
      .then(() => {
        loadingSignal((draft) => {
          draft.chapterContentLoading = false
        })

        navigate({
          to: '/course/create/$id/chapter',
          params: { id: courseId },
        })
      })
      .catch((err) => {
        toast.error(err.message)

        loadingSignal((draft) => {
          draft.chapterContentLoading = false
        })
      })
  }

  return (
    <div className='page__sidebar fixed left-0 top-[--header-height] flex h-full w-full max-w-[20rem] shrink-0 flex-col bg-[--neutral-container-soft]'>
      <div className='sidebar__header flex h-[56px] shrink-0 items-center justify-between border-b border-[--border-muted] px-[--space-x4]'>
        <FunctionButton asChild variant='primary' leftContent={<ChevronLeft />}>
          <Link to='/course/create/$id/curriculum' params={{ id: courseId }}>
            {t('backToCurriculum')}
          </Link>
        </FunctionButton>
      </div>

      <div className='sidebar__content max-h-[calc(100vh-var(--header-height)-56px)] flex-1 overflow-y-auto px-[--space-x5] pb-[--space-x5] pt-[--space-x2]'>
        <Accordion
          type='multiple'
          className='flex flex-col gap-[--space-1]'
          value={openChapters}
          onValueChange={setOpenChapters}
        >
          {(chaptersData || []).map((chapter) => {
            const chapterId = chapter?.id ?? 0

            return (
              <AccordionItem key={chapterId} value={`chapter-${chapterId}`} className='flex flex-col'>
                <AccordionTrigger className='group flex items-center gap-[--space-x4] py-[--space-x2-5]'>
                  <span className='icon text-[--foreground-default] transition-transform group-data-[state=open]:rotate-90'>
                    <ChevronRight size={16} />
                  </span>

                  <span className='base-headline-2 line-clamp-2 text-balance text-left text-[--foreground-default]'>
                    {chapter.priority}. {chapter.title}
                  </span>
                </AccordionTrigger>

                <AccordionContent
                  className={cn(
                    'overflow-hidden pl-[--space-x4] transition-[height]',
                    'data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down',
                  )}
                >
                  <div className='flex flex-col'>
                    {(chapter?.topics || []).map((topic, topicIdx) => {
                      const topicId = topic?.id ?? 0

                      return (
                        <div
                          key={topicId}
                          onClick={() => handleTopicClick(chapter.id ?? 0, topic.id ?? 0, topic?.steps?.[0]?.id ?? 0)}
                          className={cn(
                            'base-paragraph-2 w-full cursor-pointer rounded px-[--space-x3] py-[--space-x2-5] text-[--foreground-default] hover:bg-[--neutral-container-soft]',
                            currActive?.topic_id === topic?.id &&
                              'bg-[--accent-container-default] text-[--accent-active] hover:bg-[--accent-container-default]',
                          )}
                        >
                          <span className='line-clamp-2'>
                            {chapter.priority}.{topicIdx + 1} {topic.title}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </AccordionContent>
              </AccordionItem>
            )
          })}
        </Accordion>
      </div>
    </div>
  )
}
