import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarTrigger,
} from './components/Sidebar'
import { ArrowRight2, HambergerMenu, PlayCircle, TickCircle, Lock1, Icon } from 'iconsax-react'
import { Collapsible, CollapsibleContent, CollapsibleTrigger, Skeleton } from '@src/new_components'
import { useContext, useSyncExternalStore } from 'react'
import { CourseProgressCtx } from '@/layouts/Root/layouts/Authorized/layouts/Learner/layouts/Lesson/pages/LessonLayout'
import { Target } from '@hooks'
import { SignalConsumerWithSelector } from '@src/components'
import { cn } from '@src/utils'
import { courseLearnApi } from '@src/modules/CourseLearn/api'
import { useTranslation } from 'react-i18next'

const statusIcons: Record<string, Icon> = {
  ACTIVE: PlayCircle,
  COMPLETED: TickCircle,
  CLOSED: Lock1,
}

const statusColors: Record<string, string> = {
  ACTIVE: 'text-[--info-default]',
  COMPLETED: 'text-[--success-default]',
  CLOSED: 'text-[--foreground-disabled]',
}

type Props = React.ComponentProps<typeof Sidebar> & {
  collapsibleMapSignal: Target<Record<string, boolean>>
  activeSignal: Target<number>
}

export function LessonSidebar({ ...props }: Props) {
  const { t } = useTranslation()
  const { collapsibleMapSignal, activeSignal } = props
  const { courseProgressSignal, currentTopicSignal, currentChapterSignal, currentStepSignal } =
    useContext(CourseProgressCtx)!
  const { data, isLoading } = useSyncExternalStore(courseProgressSignal!.pureSubscribe, courseProgressSignal!.getValue)

  return (
    <Sidebar collapsible='icon' {...props}>
      <SidebarHeader>
        <SidebarTrigger
          className='group-data-[state=collapsed]:gap-0'
          variant='primary'
          leftContent={<HambergerMenu variant='Outline' />}
        >
          <span className='group-data-[state=collapsed]:hidden'>{t('hidePlaylist')}</span>
        </SidebarTrigger>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            <Skeleton loading={isLoading} className='h-[60px] w-full rounded-lg' count={6} />
            {data?.chapters?.map((chapter) => {
              return (
                <SignalConsumerWithSelector
                  key={chapter.id}
                  signal={collapsibleMapSignal}
                  selector={(selection) => selection[chapter.id!]}
                >
                  {({ value: isOpen }) => (
                    <Collapsible
                      asChild
                      open={isOpen}
                      onOpenChange={(isOpen) => {
                        collapsibleMapSignal((draft) => {
                          draft[chapter.id!] = isOpen
                        })
                      }}
                      className='group/collapsible'
                    >
                      <SidebarMenuItem>
                        <CollapsibleTrigger asChild>
                          <SidebarMenuButton className='text-[--foreground-default]'>
                            <ArrowRight2
                              size={16}
                              className='transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90'
                            />
                            <h3 className='base-headline-2'>{chapter.title}</h3>
                          </SidebarMenuButton>
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                          <SidebarMenuSub>
                            {chapter.topics?.map((topic) => {
                              const StatusIcon = statusIcons[topic.status!]
                              return (
                                <SignalConsumerWithSelector
                                  key={topic.id}
                                  signal={activeSignal}
                                  selector={(selection) => selection === topic.id}
                                >
                                  {({ value: isActive }) => (
                                    <SidebarMenuSubItem>
                                      <SidebarMenuSubButton
                                        isActive={isActive}
                                        disabled={topic.status === 'CLOSED'}
                                        onClick={() => {
                                          const foundChapter = data.chapters?.find(
                                            (item) => item.id === topic.chapter_id,
                                          )
                                          const foundTopic = chapter?.topics?.find((item) => item.id === topic.id)
                                          const step = foundTopic?.steps?.[0]

                                          currentChapterSignal!((draft) => {
                                            if (draft) {
                                              draft.description = foundChapter?.description
                                              draft.id = foundChapter?.id
                                              draft.priority = foundChapter?.priority!
                                              draft.status = foundChapter?.status
                                              draft.title = foundChapter?.title
                                              draft.course_id = foundChapter?.course_id
                                              draft.topics = foundChapter?.topics
                                            }
                                          })

                                          currentTopicSignal!((draft) => {
                                            if (draft) {
                                              draft.description = foundTopic?.description
                                              draft.id = foundTopic?.id
                                              draft.priority = foundTopic?.priority!
                                              draft.status = foundTopic?.status
                                              draft.title = foundTopic?.title
                                              draft.steps_info = foundTopic?.steps_info
                                              draft.chapter_id = foundTopic?.chapter_id
                                              draft.course_id = foundTopic?.course_id
                                              draft.steps = foundTopic?.steps
                                            }
                                          })
                                          collapsibleMapSignal((draft) => {
                                            draft[chapter.id!] = true
                                          })
                                          activeSignal.value = topic.id!
                                          if (step) {
                                            currentStepSignal!((draft) => {
                                              draft.status = 'fetching'
                                              draft.isFetching = true
                                              draft.isLoading = false
                                              draft.isIdle = false
                                            })
                                            courseLearnApi('', 'get', {
                                              queryParams: {
                                                chapter_id: chapter.id,
                                                course_id: data.id,
                                                step_id: step.id,
                                                topic_id: topic.id,
                                              },
                                            })
                                              .then(({ data }) => {
                                                currentStepSignal!((draft) => {
                                                  draft.status = 'idle'
                                                  draft.data = data
                                                  draft.isFetching = false
                                                  draft.isLoading = false
                                                  draft.isIdle = true
                                                })
                                              })
                                              .catch((error) => {
                                                currentStepSignal!((draft) => {
                                                  draft.status = 'idle'
                                                  draft.error = error
                                                  draft.isFetching = false
                                                  draft.isLoading = false
                                                  draft.isIdle = true
                                                })
                                              })
                                          }
                                        }}
                                      >
                                        <div className='flex flex-grow flex-col gap-[--space-x2]'>
                                          <div className='flex flex-grow items-start justify-between gap-[--space-x2]'>
                                            <h4 className='base-paragraph-2 line-clamp-2 flex-grow text-[--foreground-default]'>
                                              {topic.title}
                                            </h4>

                                            <span className={cn('icon', statusColors[topic.status!])}>
                                              {StatusIcon ? <StatusIcon variant='Bold' size={20} /> : null}
                                            </span>
                                          </div>
                                        </div>
                                      </SidebarMenuSubButton>
                                    </SidebarMenuSubItem>
                                  )}
                                </SignalConsumerWithSelector>
                              )
                            })}
                          </SidebarMenuSub>
                        </CollapsibleContent>
                      </SidebarMenuItem>
                    </Collapsible>
                  )}
                </SignalConsumerWithSelector>
              )
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
