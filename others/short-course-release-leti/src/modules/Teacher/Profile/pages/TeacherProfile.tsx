import { useTranslation } from 'react-i18next'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
  BreadcrumbPage,
  FunctionButton,
  Skeleton,
} from '@src/new_components'
import { ChevronDown } from 'lucide-react'
import { cn } from '@src/utils'
import { useEffect, useRef, useState } from 'react'
import { definitions } from '@schema'
import { useSignal } from '@hooks'
import { Data, defaultRequestValue } from '@helpers/httpClient'
import { profileApi } from '@src/modules/Learner/Account/api'
import { SignalConsumer } from '@src/components'
import TeacherProfileSidebar from '../components/TeacherProfileSidebar'

export function TeacherProfile() {
  const { t } = useTranslation()
  const [showFullDesc, setShowFullDesc] = useState(false)
  const descRef = useRef<HTMLDivElement | null>(null)
  const [descHeight, setDescHeight] = useState(0)
  const profileSignal = useSignal<Data<definitions['TeacherProfileInfoDTO'] | null>>(defaultRequestValue())

  useEffect(() => {
    fetchTeacherProfile()
  }, [])

  function fetchTeacherProfile() {
    profileSignal((draft) => {
      draft.isFetching = true
      draft.isLoading = true
      draft.isIdle = false
      draft.status = 'loading'
    })
    profileApi('teacher', 'get')
      .then(({ data }) => {
        profileSignal((draft) => {
          draft.isFetching = false
          draft.isLoading = false
          draft.isIdle = true
          draft.status = 'idle'
          draft.data = data
        })
      })
      .catch((error) => {
        profileSignal((draft) => {
          draft.isFetching = false
          draft.isLoading = false
          draft.isIdle = true
          draft.status = 'idle'
          draft.error = error
        })
      })
  }

  return (
    <div className='container-1200'>
      <SignalConsumer signal={profileSignal}>
        {({ value: { data, isLoading } }) => {
          const fullname = `${data?.firstname ?? ''} ${data?.lastname ?? ''}`

          return (
            <div className='flex flex-col gap-[--space-x10] pb-[96px] pt-[--space-x4]'>
              <div className='breadcrumbs'>
                <Breadcrumb>
                  <BreadcrumbList>
                    <BreadcrumbItem>
                      <BreadcrumbLink to={'/main'}>{t('home')}</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbPage>{t('teachers')}</BreadcrumbPage>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbPage>{fullname}</BreadcrumbPage>
                    </BreadcrumbItem>
                  </BreadcrumbList>
                </Breadcrumb>
              </div>

              <div className='grid grid-cols-3 gap-[--space-x8]'>
                <TeacherProfileSidebar data={data} isLoading={isLoading ?? false} />

                <div className='col-span-2 flex flex-col gap-[--space-x8]'>
                  <section>
                    <div className='flex flex-col gap-[--space-x4]'>
                      <Skeleton loading={false} className='h-8 w-36 rounded-md' />
                      <h2 className='base-title-1 text-[--foreground-default]'>{t('aboutMe')}</h2>

                      <div className='flex flex-col gap-[--space-x2]'>
                        <Skeleton loading={false} className='h-32 w-full rounded-md' />
                        <div
                          ref={descRef}
                          className={cn(
                            'base-paragraph-2 relative overflow-hidden text-[--foreground-default] transition-[max-height] duration-500 ease-in-out',
                            !showFullDesc &&
                              'after:absolute after:bottom-0 after:left-0 after:right-0 after:h-full after:w-full after:bg-gradient-to-t after:from-[--gradient-text-page-01-start] after:to-[--gradient-text-page-01-end]',
                          )}
                          style={{
                            maxHeight: showFullDesc ? `${descHeight}px` : '150px',
                          }}
                          dangerouslySetInnerHTML={{
                            __html: data?.about_me || '',
                          }}
                        />
                        <FunctionButton
                          className={cn(
                            '[&_svg]:rotate-0 [&_svg]:transition-transform [&_svg]:duration-300',
                            showFullDesc && '[&_svg]:rotate-180',
                          )}
                          onClick={() => {
                            // eslint-disable-next-line @typescript-eslint/no-extra-non-null-assertion
                            setDescHeight(descRef.current?.scrollHeight!!)
                            setShowFullDesc(!showFullDesc)
                          }}
                          leftContent={<ChevronDown />}
                          variant='primary'
                          block
                        >
                          {showFullDesc ? t('hide') : t('showMore')}
                        </FunctionButton>
                      </div>
                    </div>
                  </section>

                  <section>
                    <div className='flex flex-col gap-[--space-x4]'>
                      <Skeleton loading={false} className='h-8 w-36 rounded-md' />
                      <h2 className='base-title-1 text-[--foreground-default]'>{t('myCourses')}</h2>

                      <div className='grid grid-cols-3 gap-[--space-x6]'>
                        {/* <div className='col-span-1'> */}
                        {/* <CourseCardDefault loading={false} course={mockCourse} bordered /> */}
                        {/* </div> */}
                      </div>
                    </div>
                  </section>
                </div>
              </div>
            </div>
          )
        }}
      </SignalConsumer>
    </div>
  )
}
