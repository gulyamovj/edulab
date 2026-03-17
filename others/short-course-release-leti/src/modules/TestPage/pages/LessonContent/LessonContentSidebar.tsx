import { FunctionButton } from '@new_components'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@radix-ui/react-accordion'
import { Link } from '@tanstack/react-router'
import { dummyData } from '../dummy-data'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@utils'

const activeLesson = false
export default function LessonContentSidebar() {
  return (
    <div className='page__sidebar fixed left-0 top-[--header-height] flex h-full w-full max-w-[20rem] shrink-0 flex-col bg-[--neutral-container-soft]'>
      <div className='sidebar__header flex h-[56px] shrink-0 items-center justify-between border-b border-[--border-muted] px-[--space-x4]'>
        <FunctionButton asChild variant='primary' leftContent={<ChevronLeft />}>
          <Link to='.'>Back to curriculum</Link>
        </FunctionButton>
      </div>

      <div className='sidebar__content max-h-[calc(100vh-var(--header-height)-56px)] flex-1 overflow-y-auto px-[--space-x5] pb-[--space-x5] pt-[--space-x2]'>
        <Accordion type='multiple' className='flex flex-col gap-[--space-1]' defaultValue={['chapter-1']}>
          {dummyData.map((chapter) => (
            <AccordionItem key={chapter.id} value={`chapter-${chapter.id}`} className='flex flex-col'>
              <AccordionTrigger className='group flex items-center gap-[--space-x4] py-[--space-x2-5]'>
                <span className='icon text-[--foreground-default] transition-transform group-data-[state=open]:rotate-90'>
                  <ChevronRight size={16} />
                </span>
                <span className='base-headline-2 text-[--foreground-default]'>
                  Chapter {chapter.id} - {chapter.title}
                </span>
              </AccordionTrigger>
              <AccordionContent
                className={cn(
                  'overflow-hidden pl-[--space-x4] transition-[height]',
                  'data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down',
                )}
              >
                <div className='flex flex-col'>
                  {chapter.lessons.map((lesson) => (
                    <Link
                      key={lesson.id}
                      to='.'
                      className={cn(
                        'base-paragraph-2 w-full rounded px-[--space-x3] py-[--space-x2-5] text-[--foreground-default] hover:bg-[--neutral-container-soft]',
                        activeLesson &&
                          'bg-[--accent-container-default] text-[--accent-active] hover:bg-[--accent-container-default]',
                      )}
                    >
                      <span className='line-clamp-2'>
                        {chapter.id}.{lesson.id} {lesson.title}
                      </span>
                    </Link>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  )
}
