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
  AvatarText,
  Button,
} from '@src/new_components'
import { Facebook } from 'iconsax-react'
import { ChevronDown, Link2, Twitter } from 'lucide-react'
import { cn } from '@src/utils'
import { useRef, useState } from 'react'
import { AvatarImagePlaceholder } from '@src/assets/images'

// const mockCourse: definitions['CourseInfoDTO'] = {
//   authors: [
//     {
//       about:
//         'Nullam vehicula magna sit amet magna ullamcorper, at dictum est gravida. Morbi nec magna at quam malesuada accumsan. Suspendisse potenti. Vivamus feugiat massa ut tortor scelerisque, non dapibus nulla consectetur. Aliquam erat volutpat. Nullam quis arcu in magna pulvinar tincidunt. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam hendrerit nulla ut cursus laoreet. Nullam elementum lorem vel facilisis laoreet. Cras ac turpis vel erat vehicula venenatis. Duis non quam et nisi tincidunt fermentum. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nullam ullamcorper, mauris nec feugiat fermentum, purus lacus suscipit felis, et facilisis justo lacus id risus. Sed vehicula magna at lacus interdum, quis laoreet nulla condimentum. Aliquam erat volutpat. Cras et nulla in turpis consectetur suscipit. Vivamus lobortis, risus sit amet cursus tincidunt, erat turpis placerat ex, ut placerat justo lorem vel ligula. Fusce non diam felis. Praesent quis orci sit amet ante facilisis suscipit. Integer in eros molestie, ultricies arcu ac, cursus quam. Nulla facilisi. Ut egestas semper magna ac condimentum. Aliquam erat volutpat. Sed bibendum sollicitudin orci, at viverra metus vehicula sed.',
//       course_count: 4,
//       firstname: 'John',
//       lastname: 'Doe',
//       job_position: 'Teacher',
//       id: 1,
//     },
//     {
//       about:
//         'Nullam vehicula magna sit amet magna ullamcorper, at dictum est gravida. Morbi nec magna at quam malesuada accumsan. Suspendisse potenti. Vivamus feugiat massa ut tortor scelerisque, non dapibus nulla consectetur. Aliquam erat volutpat. Nullam quis arcu in magna pulvinar tincidunt. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam hendrerit nulla ut cursus laoreet. Nullam elementum lorem vel facilisis laoreet. Cras ac turpis vel erat vehicula venenatis. Duis non quam et nisi tincidunt fermentum. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nullam ullamcorper, mauris nec feugiat fermentum, purus lacus suscipit felis, et facilisis justo lacus id risus. Sed vehicula magna at lacus interdum, quis laoreet nulla condimentum. Aliquam erat volutpat. Cras et nulla in turpis consectetur suscipit. Vivamus lobortis, risus sit amet cursus tincidunt, erat turpis placerat ex, ut placerat justo lorem vel ligula. Fusce non diam felis. Praesent quis orci sit amet ante facilisis suscipit. Integer in eros molestie, ultricies arcu ac, cursus quam. Nulla facilisi. Ut egestas semper magna ac condimentum. Aliquam erat volutpat. Sed bibendum sollicitudin orci, at viverra metus vehicula sed.',
//       course_count: 7,
//       firstname: 'Darlene',
//       lastname: 'Robertson',
//       job_position: 'Teacher',
//       id: 2,
//     },
//   ],
//   category: { id: 12, title: 'Web development' },
//   description:
//     'Nullam vehicula magna sit amet magna ullamcorper, at dictum est gravida. Morbi nec magna at quam malesuada accumsan. Suspendisse potenti. Vivamus feugiat massa ut tortor scelerisque, non dapibus nulla consectetur. Aliquam erat volutpat. Nullam quis arcu in magna pulvinar tincidunt. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam hendrerit nulla ut cursus laoreet. Nullam elementum lorem vel facilisis laoreet. Cras ac turpis vel erat vehicula venenatis. Duis non quam et nisi tincidunt fermentum. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nullam ullamcorper, mauris nec feugiat fermentum, purus lacus suscipit felis, et facilisis justo lacus id risus. Sed vehicula magna at lacus interdum, quis laoreet nulla condimentum. Aliquam erat volutpat. Cras et nulla in turpis consectetur suscipit. Vivamus lobortis, risus sit amet cursus tincidunt, erat turpis placerat ex, ut placerat justo lorem vel ligula. Fusce non diam felis. Praesent quis orci sit amet ante facilisis suscipit. Integer in eros molestie, ultricies arcu ac, cursus quam. Nulla facilisi. Ut egestas semper magna ac condimentum. Aliquam erat volutpat. Sed bibendum sollicitudin orci, at viverra metus vehicula sed.',
//   id: 13,
//   is_favorite: true,
//   is_archived: false,
//   short_description:
//     'Morbi nec magna at quam malesuada accumsan. Suspendisse potenti. Vivamus feugiat massa ut tortor scelerisque, non dapibus nulla consectetur. Aliquam erat volutpat. Nullam quis arcu in magna pulvinar tincidunt. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam hendrerit nulla ut cursus laoreet. Nullam elementum lorem vel facilisis laoreet. Cras ac turpis vel erat vehicula venenatis. Duis non quam et nisi tincidunt fermentum. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nullam ullamcorper, mauris nec feugiat fermentum, purus lacus suscipit felis, et facilisis justo lacus id risus. Sed vehicula magna at lacus interdum, quis laoreet nulla condimentum. Aliquam erat volutpat. Cras et nulla in turpis consectetur suscipit. Vivamus lobortis, risus sit amet cursus tincidunt, erat turpis placerat ex, ut placerat justo lorem vel ligula. Fusce non diam felis. Praesent quis orci sit amet ante facilisis suscipit. Integer in eros molestie, ultricies arcu ac, cursus quam. Nulla facilisi. Ut egestas semper magna ac condimentum. Aliquam erat volutpat.',
//   title: 'Web design',
// }

export function TestTeacherProfile() {
  const { t } = useTranslation()
  const [showFullDesc, setShowFullDesc] = useState(false)
  const descRef = useRef<HTMLDivElement | null>(null)
  const [descHeight, setDescHeight] = useState(0)

  return (
    <div className='container-1200'>
      <div className='flex flex-col gap-[--space-x10] pb-[96px] pt-[--space-x4]'>
        <div className='breadcrumbs'>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink to={'/main'}>{t('home')}</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Teachers</BreadcrumbPage>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Darlene Robertson</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        <div className='grid grid-cols-3 gap-[--space-x8]'>
          <TeacherProfileSidebar />

          <div className='col-span-2 flex flex-col gap-[--space-x8]'>
            <section>
              <div className='flex flex-col gap-[--space-x4]'>
                <Skeleton loading={false} className='h-8 w-36 rounded-md' />
                <h2 className='base-title-1 text-[--foreground-default]'>About me</h2>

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
                      __html:
                        'Nullam vehicula magna sit amet magna ullamcorper, at dictum est gravida. Morbi nec magna at quam malesuada accumsan. Suspendisse potenti. Vivamus feugiat massa ut tortor scelerisque, non dapibus nulla consectetur. Aliquam erat volutpat. Nullam quis arcu in magna pulvinar tincidunt. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam hendrerit nulla ut cursus laoreet. Nullam elementum lorem vel facilisis laoreet. Cras ac turpis vel erat vehicula venenatis. Duis non quam et nisi tincidunt fermentum. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nullam ullamcorper, mauris nec feugiat fermentum, purus lacus suscipit felis, et facilisis justo lacus id risus. Sed vehicula magna at lacus interdum, quis laoreet nulla condimentum. Aliquam erat volutpat. Cras et nulla in turpis consectetur suscipit. Vivamus lobortis, risus sit amet cursus tincidunt, erat turpis placerat ex, ut placerat justo lorem vel ligula. Fusce non diam felis. Praesent quis orci sit amet ante facilisis suscipit. Integer in eros molestie, ultricies arcu ac, cursus quam. Nulla facilisi. Ut egestas semper magna ac condimentum. Aliquam erat volutpat. Sed bibendum sollicitudin orci, at viverra metus vehicula sed.',
                      // __html: data?.description || '',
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
                <h2 className='base-title-1 text-[--foreground-default]'>My courses</h2>

                <div className='grid grid-cols-3 gap-[--space-x6]'>
                  {/* <div className='col-span-1'>
                    <CourseCardDefault loading={false} course={mockCourse} bordered />
                  </div>

                  <div className='col-span-1'>
                    <CourseCardDefault loading={false} course={mockCourse} bordered />
                  </div>

                  <div className='col-span-1'>
                    <CourseCardDefault loading={false} course={mockCourse} bordered />
                  </div>

                  <div className='col-span-1'>
                    <CourseCardDefault loading={false} course={mockCourse} bordered />
                  </div>

                  <div className='col-span-1'>
                    <CourseCardDefault loading={false} course={mockCourse} bordered />
                  </div>

                  <div className='col-span-1'>
                    <CourseCardDefault loading={false} course={mockCourse} bordered />
                  </div> */}
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}

function TeacherProfileSidebar() {
  return (
    <div className='col-span-1'>
      <div className='sticky top-[calc(var(--header-height)+24px)] z-20 flex flex-col gap-[--space-x3]'>
        <div className='flex flex-col rounded-xl border-2 border-[--border-muted] bg-[--background-surface-1]'>
          <div className='flex flex-col gap-[--space-x4] p-[--space-x5]'>
            <Skeleton loading={false} className='h-20 w-full rounded-md' />
            <div className='authors flex items-center justify-between'>
              <AvatarText
                size='md'
                loading={false}
                direction='vertical'
                name='John Doe'
                subtitle='Teacher'
                avatarProps={{
                  size: '2xl',
                  src: AvatarImagePlaceholder,
                }}
              />

              <Button size='md' variant='primary-accent'>
                Follow
              </Button>
            </div>
          </div>

          <div className='border-t border-[--border-muted]'>
            <div className='flex justify-between px-[--space-x4] py-[--space-x3]'>
              <Skeleton loading={false} className='h-16 w-full rounded-md' />
              <div className='flex flex-col gap-1'>
                <p className='base-caption-1 text-[--foreground-muted]'>Students</p>
                <h4 className='base-title-2 text-[--foreground-default]'>15K</h4>
              </div>

              <div className='flex flex-col gap-1'>
                <p className='base-caption-1 text-[--foreground-muted]'>Reviews</p>
                <h4 className='base-title-2 text-[--foreground-default]'>10K</h4>
              </div>

              <div className='flex flex-col gap-1'>
                <p className='base-caption-1 text-[--foreground-muted]'>Courses</p>
                <h4 className='base-title-2 text-[--foreground-default]'>6</h4>
              </div>

              <div className='flex flex-col gap-1'>
                <p className='base-caption-1 text-[--foreground-muted]'>Rating</p>
                <h4 className='base-title-2 text-[--foreground-default]'>4.8</h4>
              </div>
            </div>
          </div>
        </div>

        <div className='base-paragraph-2 flex flex-col rounded-xl border-2 border-[--border-muted] bg-[--background-surface-1] text-[--foreground-default]'>
          <div className=' flex items-center justify-center gap-[--space-x3] px-[--space-x4] py-[--space-x3]'>
            <Link2 />
            <p>Website</p>
          </div>

          <div className='border-t border-[--border-muted]'>
            <div className='flex items-center justify-center gap-[--space-x3] px-[--space-x4] py-[--space-x3]'>
              <Twitter />
              <p>Twitter</p>
            </div>
          </div>

          <div className='border-t border-[--border-muted]'>
            <div className='flex items-center justify-center gap-[--space-x3] px-[--space-x4] py-[--space-x3]'>
              <Facebook />
              <p>Facebook</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
