import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  Button,
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbLink,
  BreadcrumbItem,
  BreadcrumbSeparator,
  BreadcrumbPage,
  AvatarText,
  Badge,
  Skeleton,
  FunctionButton,
  Link,
} from '@new_components'
import { cn } from '@src/utils'
import { TickCircle, VideoCircle } from 'iconsax-react'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getRouteApi } from '@tanstack/react-router'
import { useSyncExternalStore } from 'react'
import { ChevronDown } from 'lucide-react'
import { COURSE_LEARN } from '@src/modules/CourseLearn/routes'
import { SignalConsumer } from '@src/components'
import { useCourseOverview } from '../hooks/useCourseOverview'
import { isEmpty } from 'ramda'
import RequestSendDialog from '../components/dialog/RequestSendDialog'
import { CourseImagePlaceholder } from '@src/assets/images'

type EnrollmentActionProps = {
  status: 'STARTED' | 'NOT_REQUESTED' | 'REQUESTED' | 'APPROVED' | null
  isCourseLoading: boolean
  isEnrollLoading: boolean
  isPaid: boolean
  courseId: string
  onEnroll: () => void
}

function getOffsetTop(element: HTMLElement): number {
  return element.getBoundingClientRect().top + window.scrollY
}

function EnrollmentActionButton({
  status,
  isCourseLoading,
  isEnrollLoading,
  isPaid,
  courseId,
  onEnroll,
}: EnrollmentActionProps) {
  const { t } = useTranslation()

  if (isCourseLoading) {
    return <Skeleton loading={isCourseLoading} className='h-[48px] w-full' />
  }

  if (status === 'STARTED') {
    return (
      <Button asChild variant='primary-accent' size='lg'>
        <Link to={COURSE_LEARN} params={{ id: courseId }}>
          {t('continue')}
        </Link>
      </Button>
    )
  }

  if (status === 'NOT_REQUESTED' && !isPaid) {
    return (
      <Button
        loading={isEnrollLoading}
        onClick={onEnroll}
        disabled={isCourseLoading}
        variant='primary-accent'
        size='lg'
      >
        {t('enrollForFree')}
      </Button>
    )
  }

  if (status === 'NOT_REQUESTED' && isPaid) {
    return <RequestSendDialog isLoading={isEnrollLoading} onEnroll={onEnroll} />
  }

  if (status === 'REQUESTED') {
    return (
      <Button variant='primary-accent' disabled size='lg'>
        {t('underReview')}
      </Button>
    )
  }

  if (status === 'APPROVED') {
    return (
      <Button asChild variant='primary-accent' size='lg'>
        <Link to={COURSE_LEARN} params={{ id: courseId }}>
          {t('startLearn')}
        </Link>
      </Button>
    )
  }

  return null
}

// CHANGED: Updated route path to reflect new AuthorizedLayout hierarchy
const route = getRouteApi('/authorizedLayout/learnerLayout/course-overview/$id')

export default function CourseOverview() {
  const { t } = useTranslation()
  const { id } = route.useParams()
  const { enrollmentLoading, enrollmentStatus, courseDetails, onEnroll } = useCourseOverview(id || '0')

  const { data, isLoading } = useSyncExternalStore(courseDetails.pureSubscribe, courseDetails.getValue)
  const isCourseLoading = !!isLoading

  const mainSectionRef = useRef(null)
  const [offset, setOffset] = useState(0)
  const [showTruncatedText, setShowTruncatedText] = useState(false)
  const [showAllChaptersBtn, setShowAllChaptersBtn] = useState<boolean>(false)
  const descRef = useRef<HTMLDivElement | null>(null)
  const [descHeight, setDescHeight] = useState(0)
  const [hasLongDescription, setHasLongDescription] = useState(false)
  const [showFullDesc, setShowFullDesc] = useState(false)
  const [imageError, setImageError] = useState(false)
  const coverImageUrl = data?.cover_image?.original_url || data?.cover_image?.url
  const collapsedDescriptionHeight = 100

  const maxWords = 32
  const shortDescText = data?.short_description || ''
  const words = shortDescText.trim().split(/\s+/).filter(Boolean)
  const isTruncated = words.length > maxWords
  const truncatedText = isTruncated ? words.slice(0, maxWords).join(' ') + '... ' : shortDescText

  const visibleCourseChapters = data?.syllabus?.course_content.slice(0, 6) || []
  const hiddenCourseChapters = data?.syllabus?.course_content.slice(6) || []

  useEffect(() => {
    if (mainSectionRef.current) {
      setOffset(getOffsetTop(mainSectionRef.current))
    }
  }, [])

  useEffect(() => {
    setImageError(false)
  }, [data?.id, coverImageUrl])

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

  const renderChapterItem = (item: (typeof visibleCourseChapters)[number]) => (
    <AccordionItem key={item.id} value={`item-${item.id}`}>
      <AccordionTrigger>
        <div className='flex flex-col items-start justify-start gap-[--space-1]'>
          <h4 className='base-subhead text-[--foreground-default]'>{item.title || ''}</h4>
          <p className='base-caption-1 line-clamp-2 text-[--foreground-muted]'>{item.description || ''}</p>
        </div>
      </AccordionTrigger>
      <AccordionContent>
        <div className='items flex flex-col gap-[--space-x2] py-[--space-x2]'>
          {item.topics?.map((topic) => {
            return (
              <div
                key={topic.id}
                className='item flex cursor-pointer items-center gap-[--space-x2] rounded-lg px-[--space-x3] py-[--space-x2-5] transition-colors hover:bg-[--neutral-container-soft]'
              >
                <div className='base-paragraph-2 flex flex-1 items-start gap-[--space-1] text-[--foreground-default]'>
                  <h5>{topic.title || ''}</h5>
                </div>
              </div>
            )
          })}
        </div>
      </AccordionContent>
    </AccordionItem>
  )

  return (
    <div className='wrapper w-full overflow-clip'>
      <div className='container-1200'>
        <div className='grid grid-cols-1 items-start gap-[--space-x8] lg:grid-cols-3 lg:pb-[96px]'>
          <div className='col-span-full lg:col-span-2'>
            <div
              className={cn(
                'relative flex flex-col gap-[--space-x8] pb-[--space-x10] pt-[--space-x4]',
                'after:pointer-events-none after:absolute after:-left-[--container-offset] after:top-0 after:z-[0] after:h-full after:w-screen after:bg-[--accent-container-default] lg:after:-left-[--offset]',
              )}
            >
              <div className='breadcrumbs'>
                <Breadcrumb>
                  <BreadcrumbList>
                    <BreadcrumbItem>
                      <BreadcrumbLink to='/'>{t('home')}</BreadcrumbLink>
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

              <section ref={mainSectionRef} className='flex flex-col gap-[--space-x8]'>
                <div className='flex flex-col items-start gap-[--space-x4]'>
                  <h1 className='base-accent-title-1 text-balance text-[--foreground-default]'>
                    {isCourseLoading ? <Skeleton loading={isCourseLoading} className='h-11 w-80' /> : data?.title || ''}
                  </h1>

                  <div className='base-paragraph-1 flex flex-col gap-[--space-x2] text-[--foreground-soft]'>
                    {isCourseLoading ? (
                      <>
                        <Skeleton loading={isCourseLoading} className='h-[20px] w-96' />
                        <Skeleton loading={isCourseLoading} className='h-[20px] w-96' />
                      </>
                    ) : (
                      <>
                        <p>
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
                      </>
                    )}
                  </div>
                </div>

                {data?.authors && !isEmpty(data?.authors) && (
                  <div className='authors flex flex-col gap-[--space-x2]'>
                    <span className='base-caption-3-caps inline-block text-[--foreground-muted]'>{t('authors')}</span>

                    <div className='flex flex-col gap-[--space-x2]'>
                      {data?.authors?.map((author) => (
                        <AvatarText
                          loading={isCourseLoading}
                          key={author.id}
                          size='md'
                          direction='horizontal'
                          name={`${author.lastname || ''} ${author.firstname || ''}`}
                          //subtitle={author.job_position}
                          avatarProps={{
                            size: 'lg',
                            src: author.avatar?.url,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </section>
            </div>

            <div className='flex flex-col gap-[48px] pt-[48px]'>
              {/* <section> */}
              {/* <div className='grid grid-cols-4 gap-[--space-x4] border-b border-[--border-muted] pb-[--space-x6]'> */}
              {/* {!data?.level?.label ? null : (
                    <div className='flex flex-col items-start gap-[--space-1]'>
                      <span className='base-caption-3-caps text-[--foreground-muted]'>{t('skillLevel')}</span>
                      <span className='base-headline-1 text-[--foreground-default]'>{data?.level?.label || ''}</span>
                    </div>
                  )} */}

              {/* {!data?.time_to_complete ? null : (
                    <div className='flex flex-col items-start gap-[--space-1]'>
                      <span className='base-caption-3-caps text-[--foreground-muted]'>{t('timeToComplete')}</span>
                      <span className='base-headline-1 text-[--foreground-default]'>
                        {data?.time_to_complete || ''} min.
                      </span>
                    </div>
                  )} */}

              {/* {!data?.certification ? null : <div className='flex flex-col items-start gap-[--space-1]'>
                    <span className='base-caption-3-caps text-[--foreground-muted]'>{t('certOfCompletion')}</span>
                    <span className='base-headline-1 text-[--foreground-default]'>{data?.certification || ''}</span>
                  </div>} */}

              {/* {!data?.prerequisites ? null :
                  <div className='flex flex-col items-start gap-[--space-1]'>
                    <span className='base-caption-3-caps text-[--foreground-muted]'>{t('prerequisites')}</span>
                    <span className='base-headline-1 text-[--foreground-default]'>{data?.prerequisites || ''}</span>
                  </div>} */}
              {/* </div> */}
              {/* </section> */}

              {data?.what_will_learn && !isEmpty(data?.what_will_learn) && (
                <section>
                  <div className='flex flex-col gap-[--space-x4]'>
                    <h2 className='base-title-3 text-[--foreground-default]'>{t('whatYoullLearn')}</h2>
                    <div className='grid grid-cols-1 gap-[--space-x6] lg:grid-cols-3 lg:gap-[--space-x4]'>
                      {data?.what_will_learn.map((item, index) => (
                        <div key={index} className='col-span-1 flex flex-col items-start gap-[--space-x2]'>
                          <span className='icon text-[--foreground-muted] [&_svg]:size-[--size-24]'>
                            <TickCircle variant='Bold' />
                          </span>
                          <p className='base-paragraph-2 text-[--foreground-default]'>{item || ''}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              )}

              {data?.syllabus?.course_content && data?.syllabus?.course_content?.length > 0 && (
                <section>
                  <div className='flex flex-col gap-[--space-x4]'>
                    <h2 className='base-title-3 text-[--foreground-default]'>{t('courseContent')}</h2>

                    <div className='flex flex-col'>
                      <Accordion type='single' collapsible>
                        {visibleCourseChapters.map(renderChapterItem)}

                        {hiddenCourseChapters.length > 0 && (
                          <div
                            className={cn(
                              'grid transition-[grid-template-rows,opacity] duration-300 ease-out',
                              showAllChaptersBtn
                                ? 'grid-rows-[1fr] opacity-100'
                                : 'pointer-events-none grid-rows-[0fr] opacity-0',
                            )}
                          >
                            <div className='overflow-hidden'>{hiddenCourseChapters.map(renderChapterItem)}</div>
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

              {isEmpty(data?.skills) || !data?.skills ? null : (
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

              {data?.about_course && (
                <section>
                  <div className='flex flex-col gap-[--space-x2]'>
                    <h2 className='base-title-3 text-[--foreground-default]'>{t('aboutCourse')}</h2>

                    <div className='flex flex-col gap-[--space-x2]'>
                      <div
                        ref={descRef}
                        className={cn(
                          'simple-editor__custom-content base-paragraph-2  relative overflow-hidden text-[--foreground-default] transition-[max-height] duration-500 ease-in-out ',
                          hasLongDescription &&
                            !showFullDesc &&
                            'after:absolute after:bottom-0 after:left-0 after:right-0 after:h-full after:w-full after:bg-gradient-to-t after:from-[--gradient-text-page-01-start] after:to-[--gradient-text-page-01-end]',
                        )}
                        style={{
                          maxHeight: showFullDesc ? `${descHeight}px` : `${collapsedDescriptionHeight}px`,
                        }}
                        dangerouslySetInnerHTML={{
                          __html: data?.about_course || '',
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
                  </div>
                </section>
              )}

              {data?.authors && data?.authors.length > 0 && (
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
                                src: author.avatar?.original_url,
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
              )}
            </div>
          </div>

          <div
            style={{ top: `${offset}px` }}
            className={cn('course-passport static z-20 col-span-full hidden lg:sticky lg:col-span-1 lg:block')}
          >
            <div className='flex flex-col gap-[--space-x3]'>
              <div className='flex flex-col gap-[--space-x4] rounded-2xl border-2 border-[--border-muted] bg-[--background-surface-1] p-[--space-x4]'>
                <div className='thumbnail relative h-[180px] w-full overflow-hidden rounded bg-[--neutral-container-default]'>
                  {isCourseLoading ? (
                    <Skeleton loading={isCourseLoading} className='h-[180px] w-full' />
                  ) : (
                    <>
                      <img
                        className='h-full w-full object-cover'
                        src={imageError || !coverImageUrl ? CourseImagePlaceholder : coverImageUrl}
                        alt='Course thumbnail'
                        onError={() => setImageError(true)}
                      />
                      {/*<FunctionButton
                        className='absolute left-[--space-x3] top-[--space-x3] z-[1] text-[--static-white] hover:text-[--static-white]'
                        leftContent={<PlayCircle variant='Bold' />}
                        variant='secondary'
                      >
                        {t('playPreview')}
                      </FunctionButton>*/}
                    </>
                  )}
                </div>

                {isCourseLoading ? (
                  <Skeleton loading={isCourseLoading} className='h-[40px] w-1/2' />
                ) : (
                  <div className='flex items-start gap-[--space-x4]'>
                    <div className='flex flex-col gap-[--space-1]'>
                      {data?.price ? (
                        <span className='base-title-1 text-[--foreground-default]'>{data.price}</span>
                      ) : (
                        <span className='base-title-1 text-[--success-default]'>{t('free')}</span>
                      )}

                      {data?.price_old ? (
                        <span className='base-text text-[--foreground-soft] line-through'>{data.price_old}</span>
                      ) : null}
                    </div>

                    {data?.price_percent ? (
                      <Badge variant='secondary-success' size='sm'>
                        {data.price_percent}
                      </Badge>
                    ) : null}
                  </div>
                )}

                <div className='buttons flex flex-col gap-[--space-x2]'>
                  <SignalConsumer signal={enrollmentStatus}>
                    {({ value: { status } }) => {
                      return (
                        <SignalConsumer signal={enrollmentLoading}>
                          {({ value: isLoadingEnroll }) => {
                            return (
                              <EnrollmentActionButton
                                status={status}
                                isCourseLoading={isCourseLoading}
                                isEnrollLoading={isLoadingEnroll}
                                isPaid={!!data?.price}
                                courseId={id}
                                onEnroll={onEnroll}
                              />
                            )
                          }}
                        </SignalConsumer>
                      )
                    }}
                  </SignalConsumer>
                </div>
                <div className='info flex flex-col'>
                  {!data?.language?.label ? null : (
                    <div className='flex items-center justify-between gap-[--space-1] border-t border-[--border-muted] py-[--space-x4] last:pb-[--space-x2]'>
                      <span className='label base-subhead flex-1 text-left text-[--foreground-muted]'>
                        {t('language')}
                      </span>
                      <span className='value base-subhead flex-1 text-right text-[--foreground-default]'>
                        {isCourseLoading ? (
                          <Skeleton loading={isCourseLoading} className='h-[18px]' />
                        ) : (
                          data?.language?.label || ''
                        )}
                      </span>
                    </div>
                  )}

                  {!data?.category?.id ? null : (
                    <div className='flex items-center justify-between gap-[--space-1] border-t border-[--border-muted] py-[--space-x4] last:pb-[--space-x2]'>
                      <span className='label base-subhead flex-1 text-left text-[--foreground-muted]'>
                        {t('category')}
                      </span>
                      <span className='value base-subhead flex-1 text-right text-[--foreground-default]'>
                        {isCourseLoading ? (
                          <Skeleton loading={isCourseLoading} className='h-[18px]' />
                        ) : (
                          data?.category?.title || ''
                        )}
                      </span>
                    </div>
                  )}

                  {!data?.time_to_complete ? null : (
                    <div className='flex items-center justify-between gap-[--space-1] border-t border-[--border-muted] py-[--space-x4] last:pb-[--space-x2]'>
                      <span className='label base-subhead flex-1 text-left text-[--foreground-muted]'>
                        {t('timeToComplete')}
                      </span>
                      <span className='value base-subhead flex-1 text-right text-[--foreground-default]'>
                        {isCourseLoading ? (
                          <Skeleton loading={isCourseLoading} className='h-[18px]' />
                        ) : (
                          data?.time_to_complete ?? ''
                        )}
                      </span>
                    </div>
                  )}

                  {!data?.level?.value ? null : (
                    <div className='flex items-center justify-between gap-[--space-1] border-t border-[--border-muted] py-[--space-x4] last:pb-[--space-x2]'>
                      <span className='label base-subhead flex-1 text-left text-[--foreground-muted]'>
                        {t('level')}
                      </span>
                      <span className='value base-subhead flex-1 text-right text-[--foreground-default]'>
                        {isCourseLoading ? (
                          <Skeleton loading={isCourseLoading} className='h-[18px]' />
                        ) : (
                          data?.level?.label ?? ''
                        )}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className='sticky -right-[--container-offset] bottom-0 z-20 col-span-full -ml-[--container-offset] flex w-[calc(100%+var(--container-offset)*2)] items-center justify-between gap-[--space-x5] border-t border-[--border-muted] bg-[--background-surface-1] px-[--space-x4] py-[--space-x3] lg:hidden'>
            <div className='flex items-start gap-[--space-x4]'>
              <div className='flex flex-col gap-[--space-1]'>
                {data?.price ? (
                  <span className='base-title-1 text-[--foreground-default]'>{data.price}</span>
                ) : (
                  <span className='base-title-1 text-[--success-default]'>{t('free')}</span>
                )}

                {data?.price_old ? (
                  <span className='base-text text-[--foreground-soft] line-through'>{data.price_old}</span>
                ) : null}
              </div>

              {data?.price_percent ? (
                <Badge variant='secondary-success' size='sm'>
                  {data.price_percent}
                </Badge>
              ) : null}
            </div>
            <div className='buttons flex flex-col gap-[--space-x2]'>
              <SignalConsumer signal={enrollmentStatus}>
                {({ value: { status } }) => {
                  return (
                    <SignalConsumer signal={enrollmentLoading}>
                      {({ value: isLoadingEnroll }) => {
                        return (
                          <EnrollmentActionButton
                            status={status}
                            isCourseLoading={isCourseLoading}
                            isEnrollLoading={isLoadingEnroll}
                            isPaid={!!data?.price}
                            courseId={id}
                            onEnroll={onEnroll}
                          />
                        )
                      }}
                    </SignalConsumer>
                  )
                }}
              </SignalConsumer>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
