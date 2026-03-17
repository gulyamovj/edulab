import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  AvatarText,
  Badge,
  Skeleton,
  FunctionButton,
  Button,
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from '@new_components'
import { cn, sanitizeHtml } from '@src/utils'
import { TickCircle, VideoCircle } from 'iconsax-react'
import { useContext, useEffect, useRef, useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { getRouteApi } from '@tanstack/react-router'
import { ChevronDown } from 'lucide-react'
import { isEmpty } from 'ramda'
import moment from 'moment'
import PreviewDialog from '../components/dialogs/PreviewDialog'
import { CourseCreateCtx } from '@/layouts/Root/layouts/Authorized/layouts/Teacher/layouts/CourseCreate/pages/CreatedCourseLayoutPage'

function getOffsetTop(element: HTMLElement): number {
  return element.getBoundingClientRect().top + window.scrollY
}

// CHANGED: Updated route path to reflect new PublicLayout hierarchy
const route = getRouteApi('/authorizedLayout/teacherLayout/course/create/$id/preview')

export default function CourseCreatePreview() {
  const { t } = useTranslation()
  const { courseInfoData, courseInfoLoading } = useContext(CourseCreateCtx)
  const navigate = route.useNavigate()

  const mainSectionRef = useRef(null)
  const [offset, setOffset] = useState(0)
  const [showTruncatedText, setShowTruncatedText] = useState(false)
  const [showAllChaptersBtn, setShowAllChaptersBtn] = useState(false)
  const descRef = useRef<HTMLDivElement | null>(null)
  const [descHeight, setDescHeight] = useState(0)
  const [hasLongDescription, setHasLongDescription] = useState(false)
  const [showFullDesc, setShowFullDesc] = useState(false)
  const collapsedDescriptionHeight = 100

  // Memoize string operations to prevent re-computation on every render
  const { truncatedText, isTruncated, shortDescText } = useMemo(() => {
    const maxWords = 32
    const shortDescText = courseInfoData?.short_description || ''
    const words = shortDescText.trim().split(/\s+/).filter(Boolean)
    const isTruncated = words.length > maxWords
    const truncatedText = isTruncated ? words.slice(0, maxWords).join(' ') + '... ' : shortDescText

    return { truncatedText, isTruncated, shortDescText }
  }, [courseInfoData?.short_description])

  const visibleCourseChapters = useMemo(
    () => courseInfoData?.syllabus?.course_content.slice(0, 6) || [],
    [courseInfoData?.syllabus?.course_content],
  )
  const hiddenCourseChapters = useMemo(
    () => courseInfoData?.syllabus?.course_content.slice(6) || [],
    [courseInfoData?.syllabus?.course_content],
  )

  useEffect(() => {
    if (mainSectionRef.current) {
      setOffset(getOffsetTop(mainSectionRef.current))
    }
  }, [])

  useEffect(() => {
    const descriptionHeight = descRef.current?.scrollHeight || 0
    setDescHeight(descriptionHeight)
    setHasLongDescription(descriptionHeight > collapsedDescriptionHeight)
  }, [courseInfoData?.id, courseInfoData?.about_course, collapsedDescriptionHeight])

  useEffect(() => {
    setShowTruncatedText(false)
    setShowAllChaptersBtn(false)
    setShowFullDesc(false)
    setDescHeight(0)
    setHasLongDescription(false)
  }, [courseInfoData?.id])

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

  return (
    <div className='wrapper w-full overflow-clip'>
      <div className='container-1200'>
        <div className='grid grid-cols-3 items-start gap-[--space-x8] pb-[96px]'>
          <div className='col-span-2'>
            <div className='relative flex flex-col gap-[--space-x8] pb-[--space-x10] pt-[--space-x4] after:pointer-events-none after:absolute after:-left-[--offset] after:top-0 after:z-[0] after:h-full after:w-screen after:bg-[--accent-container-default]'>
              <section ref={mainSectionRef} className='flex flex-col gap-[--space-x8]'>
                <div className='flex flex-col items-start gap-[--space-x4]'>
                  <div className='breadcrumbs'>
                    <Breadcrumb>
                      <BreadcrumbList>
                        <BreadcrumbItem>
                          <BreadcrumbLink to='/main'>{t('home')}</BreadcrumbLink>
                        </BreadcrumbItem>

                        <BreadcrumbSeparator />

                        <BreadcrumbItem>
                          <BreadcrumbLink to='.'>{courseInfoData?.category?.title ?? 'Category'}</BreadcrumbLink>
                        </BreadcrumbItem>

                        <BreadcrumbSeparator />

                        <BreadcrumbItem>
                          <BreadcrumbPage>{courseInfoData?.title || ''}</BreadcrumbPage>
                        </BreadcrumbItem>
                      </BreadcrumbList>
                    </Breadcrumb>
                  </div>

                  <h1 className='base-accent-title-1 text-balance text-[--foreground-default]'>
                    {courseInfoLoading ? (
                      <Skeleton loading={courseInfoLoading} className='h-11 w-80' />
                    ) : (
                      courseInfoData?.title || ''
                    )}
                  </h1>
                  <div className='base-paragraph-1 flex flex-col gap-[--space-x2] text-[--foreground-soft]'>
                    {courseInfoLoading ? (
                      <>
                        <Skeleton loading={courseInfoLoading} className='h-[20px] w-96' />
                        <Skeleton loading={courseInfoLoading} className='h-[20px] w-96' />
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

                {courseInfoData?.authors && !isEmpty(courseInfoData?.authors) && (
                  <div className='authors flex flex-col gap-[--space-x2]'>
                    <span className='base-caption-3-caps inline-block text-[--foreground-muted]'>{t('authors')}</span>
                    <div className='flex flex-col gap-[--space-x2]'>
                      {courseInfoData?.authors?.map((author) => (
                        <AvatarText
                          loading={courseInfoLoading}
                          key={author.id}
                          size='md'
                          direction='horizontal'
                          name={`${author.lastname || ''} ${author.firstname || ''}`}
                          subtitle={author.job_position}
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
              <section>
                <div className='grid grid-cols-4 gap-[--space-x4] border-b border-[--border-muted] pb-[--space-x6]'>
                  {!courseInfoData?.level?.label ? null : (
                    <div className='flex flex-col items-start gap-[--space-1]'>
                      <span className='base-caption-3-caps text-[--foreground-muted]'>{t('skillLevel')}</span>
                      <span className='base-headline-1 text-[--foreground-default]'>
                        {courseInfoData?.level?.label || ''}
                      </span>
                    </div>
                  )}

                  {!courseInfoData?.completion_time ? null : (
                    <div className='flex flex-col items-start gap-[--space-1]'>
                      <span className='base-caption-3-caps text-[--foreground-muted]'>{t('timeToComplete')}</span>
                      <span className='base-headline-1 text-[--foreground-default]'>
                        {courseInfoData?.completion_time || ''} min.
                      </span>
                    </div>
                  )}

                  {/* {!data?.certification ? null : <div className='flex flex-col items-start gap-[--space-1]'>
                    <span className='base-caption-3-caps text-[--foreground-muted]'>{t('certOfCompletion')}</span>
                    <span className='base-headline-1 text-[--foreground-default]'>{data?.certification || ''}</span>
                  </div>} */}

                  {/* {!data?.prerequisites ? null :
                  <div className='flex flex-col items-start gap-[--space-1]'>
                    <span className='base-caption-3-caps text-[--foreground-muted]'>{t('prerequisites')}</span>
                    <span className='base-headline-1 text-[--foreground-default]'>{data?.prerequisites || ''}</span>
                  </div>} */}
                </div>
              </section>

              {courseInfoData?.what_will_learn && !isEmpty(courseInfoData?.what_will_learn) && (
                <section>
                  <div className='flex flex-col gap-[--space-x4]'>
                    <h2 className='base-title-3 text-[--foreground-default]'>{t('whatYoullLearn')}</h2>
                    <div className='grid grid-cols-3 gap-[--space-x4]'>
                      {courseInfoData.what_will_learn.map(
                        (item, index) =>
                          item &&
                          item.trim() !== '' && (
                            <div key={index} className='col-span-1 flex flex-col items-start gap-[--space-x2]'>
                              <span className='icon text-[--foreground-muted] [&_svg]:size-[--size-24]'>
                                <TickCircle variant='Bold' />
                              </span>
                              <p className='base-paragraph-2 text-[--foreground-default]'>{item || ''}</p>
                            </div>
                          ),
                      )}
                    </div>
                  </div>
                </section>
              )}

              {courseInfoData?.syllabus?.course_content && courseInfoData?.syllabus?.course_content?.length > 0 && (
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

                    {courseInfoData?.syllabus?.course_content.length > 6 ? (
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

              {isEmpty(courseInfoData?.skills) || !courseInfoData?.skills ? null : (
                <section>
                  <div className='flex flex-col gap-[--space-x4]'>
                    <h2 className='base-title-3 text-[--foreground-default]'>{t('skillsUGain')}</h2>

                    <div className='flex flex-wrap gap-[--space-x2] text-balance'>
                      {courseInfoData?.skills?.map((skill) => (
                        <Badge key={skill.value} variant='secondary-neutral' size='sm'>
                          {skill.label || ''}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </section>
              )}

              {courseInfoData?.about_course && (
                <section>
                  <div className='flex flex-col gap-[--space-x2]'>
                    <h2 className='base-title-3 text-[--foreground-default]'>{t('aboutCourse')}</h2>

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
                          __html: sanitizeHtml(courseInfoData?.about_course || ''),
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

              {courseInfoData?.authors && courseInfoData?.authors.length > 0 && (
                <section>
                  <div className='flex flex-col gap-[--space-x4]'>
                    <h2 className='base-title-3 text-[--foreground-default]'>{t('authors')}</h2>

                    <div className='flex flex-col gap-[--space-x6]'>
                      {courseInfoData?.authors.map((author) => (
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

                              <span>
                                {t('numberOfCourses', {
                                  count: author.course_count,
                                })}
                              </span>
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

          <div style={{ top: `${offset}px` }} className={cn('course-passport sticky z-20 col-span-1')}>
            <div className='flex flex-col gap-[--space-x3]'>
              <div className='flex flex-col gap-[--space-x4] rounded-2xl border-2 border-[--border-muted] bg-[--background-surface-1] p-[--space-x4]'>
                <div className='thumbnail relative h-[180px] w-full overflow-hidden rounded'>
                  {courseInfoLoading ? (
                    <Skeleton loading={courseInfoLoading} className='h-[180px] w-full' />
                  ) : (
                    <>
                      <img
                        className='h-full w-full object-cover'
                        src={courseInfoData?.cover_image?.original_url || 'https://placehold.co/320x180'}
                        alt='Course thumbnail'
                      />

                      {courseInfoData?.preview_video?.url && <PreviewDialog url={courseInfoData.preview_video.url} />}
                      <div className='absolute left-0 top-0 z-[1] h-full w-full bg-black bg-opacity-50' />
                    </>
                  )}
                </div>

                <div className='buttons flex flex-col gap-[--space-x2]'>
                  <Button
                    variant='primary-accent'
                    size='lg'
                    onClick={() =>
                      navigate({
                        to: '/course/create/$id/scorm',
                        params: { id: `${courseInfoData?.id}` },
                      })
                    }
                  >
                    {t('startCourse')}
                  </Button>
                </div>

                <div className='info flex flex-col'>
                  {!courseInfoData?.type?.value ? null : (
                    <div className='flex items-center justify-between gap-[--space-1] border-t border-[--border-muted] py-[--space-x4] last:pb-[--space-x2]'>
                      <span className='label base-subhead flex-1 text-left text-[--foreground-muted]'>
                        {t('activity')}
                      </span>

                      <span className='value base-subhead flex-1 text-right text-[--foreground-default]'>
                        {courseInfoLoading ? (
                          <Skeleton loading={courseInfoLoading} className='h-[18px]' />
                        ) : courseInfoData.type.value === 'XAPI' ? (
                          'SCORM'
                        ) : (
                          courseInfoData.type?.label
                        )}
                      </span>
                    </div>
                  )}

                  {!courseInfoData?.language?.label ? null : (
                    <div className='flex items-center justify-between gap-[--space-1] border-t border-[--border-muted] py-[--space-x4] last:pb-[--space-x2]'>
                      <span className='label base-subhead flex-1 text-left text-[--foreground-muted]'>
                        {t('language')}
                      </span>

                      <span className='value base-subhead flex-1 text-right text-[--foreground-default]'>
                        {courseInfoLoading ? (
                          <Skeleton loading={courseInfoLoading} className='h-[18px]' />
                        ) : (
                          courseInfoData?.language?.label || ''
                        )}
                      </span>
                    </div>
                  )}

                  {!courseInfoData?.category?.id ? null : (
                    <div className='flex items-center justify-between gap-[--space-1] border-t border-[--border-muted] py-[--space-x4] last:pb-[--space-x2]'>
                      <span className='label base-subhead flex-1 text-left text-[--foreground-muted]'>
                        {t('category')}
                      </span>

                      <span className='value base-subhead flex-1 text-right text-[--foreground-default]'>
                        {courseInfoLoading ? (
                          <Skeleton loading={courseInfoLoading} className='h-[18px]' />
                        ) : (
                          courseInfoData?.category?.title || ''
                        )}
                      </span>
                    </div>
                  )}

                  {!courseInfoData?.updated_date ? null : (
                    <div className='flex items-center justify-between gap-[--space-1] border-t border-[--border-muted] py-[--space-x4] last:pb-[--space-x2]'>
                      <span className='label base-subhead flex-1 text-left text-[--foreground-muted]'>
                        {t('lastUpdate')}
                      </span>

                      <span className='value base-subhead flex-1 text-right text-[--foreground-default]'>
                        {courseInfoLoading ? (
                          <Skeleton loading={courseInfoLoading} className='h-[18px]' />
                        ) : (
                          moment(courseInfoData?.updated_date).format('Do MMM YYYY')
                        )}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
