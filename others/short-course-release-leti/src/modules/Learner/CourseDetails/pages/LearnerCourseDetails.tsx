import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
  BreadcrumbPage,
  Button,
  AvatarText,
  Progress,
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  Badge,
  Link,
  FunctionButton,
} from '@src/new_components'
import { cn, queryClient } from '@utils'
import { VideoCircle } from 'iconsax-react'
import { Check, ChevronDown } from 'lucide-react'
import { Fragment, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useSignal } from '@hooks'
import { toast } from 'sonner'
import { EmojiCongrats } from '@src/assets/icons'
import { getRouteApi } from '@tanstack/react-router'
import { isEmpty, pathOr } from 'ramda'
import { COURSE_LEARN } from '@src/modules/CourseLearn/routes'
import { SignalConsumer } from '@src/components'
import { CongratsIcon, DecorativeConfetti } from '@/assets/images'
import { courseInfoQuery } from '@/modules/Course/api'

// CHANGED: Updated route path to reflect new AuthorizedLayout hierarchy
const Route = getRouteApi('/authorizedLayout/learnerLayout/learner/course-details/$id')

export function LearnerCourseDetails() {
  const { id } = Route.useParams()
  const data = queryClient.getQueryData(courseInfoQuery({ id }).queryKey)
  const navigate = Route.useNavigate()
  const { t } = useTranslation()
  const enrollmentLoadingSignal = useSignal(false)
  // const courseDetailsSignal = useSignal<Data<definitions['CourseFullInfoDTO'] | null>>(defaultRequestValue)

  // const { data, isFetching, isLoading } = useSyncExternalStore(
  //   courseDetailsSignal.pureSubscribe,
  //   courseDetailsSignal.getValue,
  // )

  const [showAllChaptersBtn, setShowAllChaptersBtn] = useState<boolean>(false)
  const [showTruncatedText, setShowTruncatedText] = useState(false)
  const descRef = useRef<HTMLDivElement | null>(null)
  const [descHeight, setDescHeight] = useState(0)
  const [hasLongDescription, setHasLongDescription] = useState(false)
  const [showFullDesc, setShowFullDesc] = useState(false)
  const collapsedDescriptionHeight = 100

  const maxWords = 32
  const shortDescText = data?.short_description || ''
  const words = shortDescText.trim().split(/\s+/).filter(Boolean)
  const isTruncated = words.length > maxWords
  const truncatedText = isTruncated ? words.slice(0, maxWords).join(' ') + '... ' : shortDescText

  const visibleCourseChapters = data?.syllabus?.course_content.slice(0, 6) || []
  const hiddenCourseChapters = data?.syllabus?.course_content.slice(6) || []

  const hasFinished = data?.status?.value === 'FINISHED'

  useEffect(() => {
    const descriptionHeight = descRef.current?.scrollHeight || 0
    setDescHeight(descriptionHeight)
    setHasLongDescription(descriptionHeight > collapsedDescriptionHeight)
  }, [data?.id, data?.about_course, collapsedDescriptionHeight])

  useEffect(() => {
    setShowTruncatedText(false)
    setShowAllChaptersBtn(false)
    setShowFullDesc(false)
    setDescHeight(0)
    setHasLongDescription(false)
  }, [data?.id])

  const renderChapterItem = (item: (typeof visibleCourseChapters)[number], hiddenOffset = 0) => (
    <AccordionItem key={item.id} value={`item-${item.id}`}>
      <AccordionTrigger>
        <div className='flex flex-col items-start justify-start gap-[--space-1]'>
          <h4 className='base-subhead text-[--foreground-default]'>{item.title || ''}</h4>

          <p className='base-caption-1 line-clamp-2 text-[--foreground-muted]'>{item.description || ''}</p>
        </div>
      </AccordionTrigger>

      <AccordionContent>
        <div className='items flex flex-col gap-[--space-x2] py-[--space-x2]'>
          {item.topics?.map((topic, topicIndex) => {
            return (
              <div
                key={topic.id}
                className='item flex cursor-pointer items-center gap-[--space-x2] rounded-lg px-[--space-x3] py-[--space-x2-5] transition-colors hover:bg-[--neutral-container-soft]'
              >
                <div className='base-paragraph-2 flex flex-1 items-start gap-[--space-1] text-[--foreground-default]'>
                  <span>
                    {hiddenOffset + 1}.{topicIndex + 1}
                  </span>

                  <h5>{topic.title || ''}</h5>
                </div>
              </div>
            )
          })}
        </div>
      </AccordionContent>
    </AccordionItem>
  )

  // useEffect(() => {
  //   if (id && !isNaN(parseInt(id))) {
  //     changeSignalStatus(courseDetailsSignal, 'loading')
  //     enrollmentApi('check', 'get', {
  //       queryParams: { course_id: id },
  //     }).then(({ data: hasEnrolled }) => {
  //       if (!hasEnrolled) {
  //         return navigate({ to: '/course-overview/$id', params: { id } })
  //       }
  //       courseApi('{id}', 'get', { pathParams: { id } })
  //         .then(({ data }) => {
  //           changeSignalStatus(courseDetailsSignal, 'idle', { data })
  //         })
  //         .catch((error) => {
  //           toast.error(error?.data?.message || t('error'), {
  //             position: 'top-right',
  //             richColors: true,
  //           })
  //           changeSignalStatus(courseDetailsSignal, 'idle', { error })
  //         })
  //     })
  //   }
  // }, [])

  return (
    <div className='container-1200'>
      <div className='flex flex-col gap-[--space-x10] pb-[--space-x10] pt-[--space-x4] lg:pb-[96px]'>
        <div className='breadcrumbs'>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink to='/main'>{t('home')}</BreadcrumbLink>
              </BreadcrumbItem>

              <BreadcrumbSeparator />

              <BreadcrumbItem>
                <BreadcrumbPage>{data?.category?.title || ''}</BreadcrumbPage>
              </BreadcrumbItem>

              <BreadcrumbSeparator />

              <BreadcrumbItem>
                <BreadcrumbPage>{data?.title || ''}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        <div className='grid grid-cols-1 gap-[--space-x4] lg:grid-cols-[350px_1fr_1fr]'>
          <div className='course-passport col-span-full lg:col-span-1'>
            <div className='sticky top-[calc(var(--header-height)+24px)] z-20 flex flex-col gap-[--space-x3]'>
              <div className='flex flex-col rounded-xl border-2 border-[--border-muted] bg-[--background-surface-1]'>
                <div className='title flex flex-col gap-[--space-x4] p-[--space-x5]'>
                  <div className='flex flex-col gap-[--space-x2]'>
                    <h1 className={cn('base-title-2 text-balance text-[--foreground-default]')}>{data?.title || ''}</h1>

                    <p className={cn('base-subhead text-balance text-[--foreground-soft]')}>
                      {showTruncatedText ? shortDescText : truncatedText}
                      {isTruncated && !showTruncatedText && (
                        <FunctionButton
                          className='ml-0.5 text-[--info-default]'
                          onClick={(e) => {
                            e.preventDefault()
                            setShowTruncatedText(true)
                          }}
                        >
                          {t('show')}
                        </FunctionButton>
                      )}
                    </p>
                  </div>

                  {!data?.authors || isEmpty(data?.authors) ? null : (
                    <div className='authors flex flex-col gap-[--space-x3]'>
                      <span className='base-caption-3-caps text-[--foreground-muted]'>{t('authors')}</span>

                      <div className='flex flex-col gap-[--space-x2-5]'>
                        {data?.authors?.map((author) => (
                          <AvatarText
                            key={author.id}
                            direction='vertical'
                            size='md'
                            name={`${author.lastname || ''} ${author.firstname || ''}` || ''}
                            subtitle={author.job_position || ''}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className='flex flex-col gap-[--space-x4] border-t border-[--border-muted] p-[--space-x5]'>
                  <div className='progress flex flex-col gap-[--space-x2-5]'>
                    <div
                      className={cn(
                        'base-subhead flex items-center justify-between gap-[--space-x2]',
                        hasFinished ? 'text-[--success-default]' : 'text-[--foreground-default]',
                      )}
                    >
                      {hasFinished ? (
                        <Fragment>
                          <span>
                            {data?.progress || 0}% {t('completed')}
                          </span>

                          <span className='icon'>
                            <Check size={16} />
                          </span>
                        </Fragment>
                      ) : (
                        <span>
                          {data?.progress || 0}% {t('complete')}
                        </span>
                      )}
                    </div>

                    <Progress value={data?.progress || 0} />
                  </div>

                  <div className='flex flex-col gap-[--space-x2]'>
                    {hasFinished ? (
                      <Button block variant='primary-success' asChild>
                        <Link preload={false} to={COURSE_LEARN} params={{ id }}>
                          {t('viewCourseContent')}
                        </Link>
                      </Button>
                    ) : !data?.progress ? (
                      <SignalConsumer signal={enrollmentLoadingSignal}>
                        {({ value }) => (
                          <Button
                            loading={value}
                            block
                            variant='primary-accent'
                            onClick={async () => {
                              enrollmentLoadingSignal.value = true
                              try {
                                // const {
                                //   data: { course },
                                // } = await enrollmentApi('start', 'post', {
                                //   data: { course_id: id },
                                // })
                                // console.log('course', course)
                                navigate({
                                  to: COURSE_LEARN,
                                  from: '/learner/course-details/$id',
                                  params: { id: `${id}` },
                                })
                              } catch (error) {
                                toast.error(pathOr(t('error'), ['data', 'message'], error), {
                                  position: 'top-right',
                                  richColors: true,
                                })
                              } finally {
                                enrollmentLoadingSignal.value = false
                              }
                            }}
                          >
                            {t('startCourse')}
                          </Button>
                        )}
                      </SignalConsumer>
                    ) : (
                      <Button block variant='outline-accent' asChild>
                        <Link preload={false} to={COURSE_LEARN} params={{ id }}>
                          {t('continueCourse')}
                        </Link>
                      </Button>
                    )}
                  </div>

                  <div className='info flex flex-col'>
                    <div className='flex items-center justify-between gap-[--space-1] border-t border-[--border-muted] py-[--space-x4] last:pb-0'>
                      <span className='label base-subhead flex-1 text-left text-[--foreground-muted]'>
                        {t('language')}
                      </span>

                      <span className='value base-subhead flex-1 text-right text-[--foreground-default]'>
                        {data?.language?.label || ''}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className='col-span-full flex flex-col gap-[--space-x8] lg:col-span-2'>
            {hasFinished ? (
              <section>
                <div className='flex items-start gap-[--space-x5] rounded-xl border-2 border-[--border-muted] bg-[--background-surface-1] p-[--space-x5]'>
                  <div className='left shrink-0'>
                    <span className='icon'>
                      <EmojiCongrats />
                    </span>
                  </div>

                  <div className='right flex flex-1 flex-col items-start gap-[--space-x2]'>
                    <div className='flex flex-col gap-[--space-1]'>
                      <h3 className='base-title-3 text-[--success-default]'>{t('wellDone')}</h3>

                      <p className='base-paragraph-2 text-[--foreground-soft]'>{t('heresWhatUAchieved')}:</p>
                    </div>

                    <div className='flex flex-wrap gap-[--space-1]'>
                      {data?.skills &&
                        !isEmpty(data?.skills) &&
                        data?.skills?.map((skill) => (
                          <Badge key={skill.value} variant='secondary-neutral' size='sm'>
                            {skill.label || ''}
                          </Badge>
                        ))}
                    </div>
                  </div>
                </div>
              </section>
            ) : (
              <div className='relative flex flex-col items-center justify-center gap-[--space-x2-5] overflow-hidden rounded-xl bg-[--background-surface-4] px-[--space-x5] pb-[--space-x6] pt-[--space-x4] text-center'>
                <div className='relative z-[2] mx-auto max-w-96'>
                  <div className='icon w-full max-w-[60px]'>
                    <img
                      className='aspect-square h-full w-full object-contain'
                      src={CongratsIcon}
                      alt='Congrats icon'
                    />
                  </div>

                  <div className='flex flex-col gap-[--space-x2]'>
                    <h2 className='base-title-1 text-[--foreground-default]'>{t('youAreEnrolled')}</h2>

                    <p className='base-text text-balance text-[--foreground-soft]'>
                      {t('youAreEnrolledToBeginClickTheStartButton')}
                    </p>
                  </div>
                </div>

                <img
                  className='pointer-events-none absolute -left-[40px] top-[17px] hidden object-contain lg:block'
                  src={DecorativeConfetti}
                  alt='Decorative confetti'
                />

                <img
                  className='pointer-events-none absolute -right-[40px] bottom-0 hidden object-contain lg:block'
                  src={DecorativeConfetti}
                  alt='Decorative confetti'
                />
              </div>
            )}

            {!data?.syllabus?.course_content ? null : (
              <section>
                <div className='flex flex-col gap-[--space-x4]'>
                  <h2 className='base-title-3 text-[--foreground-default]'>{t('courseContent')}</h2>

                  <div className='flex flex-col'>
                    <Accordion type='single' collapsible>
                      {visibleCourseChapters.map((item, chapterIndex) => renderChapterItem(item, chapterIndex))}

                      {hiddenCourseChapters.length > 0 && (
                        <div
                          className={cn(
                            'grid transition-[grid-template-rows,opacity] duration-300 ease-out',
                            showAllChaptersBtn
                              ? 'grid-rows-[1fr] opacity-100'
                              : 'pointer-events-none grid-rows-[0fr] opacity-0',
                          )}
                        >
                          <div className='overflow-hidden'>
                            {hiddenCourseChapters.map((item, chapterIndex) =>
                              renderChapterItem(item, visibleCourseChapters.length + chapterIndex),
                            )}
                          </div>
                        </div>
                      )}
                    </Accordion>
                  </div>

                  {data?.syllabus?.course_content.length > 6 ? (
                    <FunctionButton
                      className={cn(
                        '[&_svg]:rotate-0 [&_svg]:transition-transform [&_svg]:duration-300',
                        showAllChaptersBtn && '[&_svg]:rotate-180',
                      )}
                      leftContent={<ChevronDown />}
                      variant='primary'
                      onClick={() => setShowAllChaptersBtn(!showAllChaptersBtn)}
                      block
                    >
                      {showAllChaptersBtn ? t('hide') : t('showAllChapters')}
                    </FunctionButton>
                  ) : null}
                </div>
              </section>
            )}

            {!data?.skills || isEmpty(data?.skills) ? null : (
              <section>
                <div className='flex flex-col gap-[--space-x4]'>
                  <h2 className='base-title-3 text-[--foreground-default]'>{t('skillsUGain')}</h2>

                  <div className='flex flex-wrap gap-[--space-x2] text-balance'>
                    {data?.skills?.map((skill) => (
                      <Badge key={skill.value} variant='secondary-neutral' size='sm'>
                        {skill.label || ''}
                      </Badge>
                    ))}
                  </div>
                </div>
              </section>
            )}

            <section>
              <div className='flex flex-col gap-[--space-x2]'>
                <h2 className='base-title-3 text-[--foreground-default]'>{t('description')}</h2>

                {data?.about_course && (
                  <div className='flex flex-col gap-[--space-x2]'>
                    <div
                      ref={descRef}
                      className={cn(
                        'simple-editor__custom-content base-paragraph-2 relative overflow-hidden text-[--foreground-default] transition-[max-height] duration-500 ease-in-out',
                        hasLongDescription &&
                          !showFullDesc &&
                          'after:absolute after:bottom-0 after:left-0 after:right-0 after:h-full after:w-full after:bg-gradient-to-t after:from-[--gradient-text-page-01-start] after:to-[--gradient-text-page-01-end]',
                      )}
                      style={{
                        maxHeight: showFullDesc ? `${descHeight}px` : `${collapsedDescriptionHeight}px`,
                      }}
                      dangerouslySetInnerHTML={{
                        __html: data.about_course || '',
                      }}
                    />

                    {hasLongDescription && (
                      <FunctionButton
                        className={cn(
                          '[&_svg]:rotate-0 [&_svg]:transition-transform [&_svg]:duration-300',
                          showFullDesc && '[&_svg]:rotate-180',
                        )}
                        onClick={() => {
                          setDescHeight(descRef.current?.scrollHeight || 0)
                          setShowFullDesc(!showFullDesc)
                        }}
                        leftContent={<ChevronDown />}
                        variant='primary'
                        block
                      >
                        {showFullDesc ? t('hide') : t('showMore')}
                      </FunctionButton>
                    )}
                  </div>
                )}
              </div>
            </section>

            {data?.authors && !isEmpty(data?.authors) ? (
              <section>
                <div className='flex flex-col gap-[--space-x4]'>
                  <h2 className='base-title-3 text-[--foreground-default]'>{t('authors')}</h2>

                  <div className='flex flex-col gap-[--space-x6]'>
                    {data?.authors.map((author) => (
                      <div key={author.id} className='flex flex-col gap-[--space-x4]'>
                        <div className='flex items-center justify-between gap-[--space-x2]'>
                          <AvatarText
                            size='md'
                            direction='vertical'
                            name={`${author.lastname || ''} ${author.firstname || ''}`}
                            subtitle={author.job_position}
                            avatarProps={{
                              size: 'lg',
                              src: author.avatar?.url,
                            }}
                          />

                          <div className='base-caption-1 inline-flex items-center gap-[--space-x1-5] rounded-xl border-2 border-[--border-muted] px-[--space-x3] py-[--space-x2-5] text-[--foreground-default]'>
                            <span className='icon text-[--accent-default] [&_svg]:size-[--size-16]'>
                              <VideoCircle variant='Bold' />
                            </span>

                            <span>{t('numberOfCourses', { count: author.course_count })}</span>
                          </div>
                        </div>

                        {author.about && (
                          <div className='base-paragraph-2 flex flex-col gap-[--space-x2] text-[--foreground-default]'>
                            <p>{author.about || ''}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}
