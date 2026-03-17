import { definitions } from '@schema'

interface CourseCardProps extends Omit<React.ComponentPropsWithoutRef<'div'>, 'id'> {
  bordered?: boolean
  discount?: boolean
  free?: boolean
  title: string
  id: string | number
  courseItem?: definitions['CourseInfoDTO']
}

const CourseCard: React.FC<CourseCardProps> = () => {
  return (
    <>
      {/* <Link
        preload={false}
        to={`course/${courseItem?.course?.id}/${courseItem?.id}`}
        className={cn(
          'card-shadow--hover relative flex flex-col items-start gap-4 rounded-xl border-2 border-[var(--static-transparent)] bg-[var(--background-surface-1)] p-4 transition-shadow focus-visible:outline-none',
          bordered && 'border-[var(--border-muted)]',
          className,
        )}
      > */}
      {/* <div className='relative min-h-[140px] w-full'> */}
      {/* <img
            fetchPriority='high'
            className='rounded object-cover'
            sizes='100%'
            src={courseItem?.course?.thumbnail?.original_url ?? '/assets/images/examples/course-thumbnail.png'}
            alt='Placeholder image'
          /> */}
      {/* </div> */}
      {/* <div className='flex h-full flex-col gap-4'> */}
      {/* <div className='flex flex-col gap-3'> */}
      {/* <div className='flex flex-col gap-0.5'>
              <span className='base-caption-3 line-clamp-1 text-[var(--foreground-muted)]'>
                {courseItem?.course?.name ?? ''}
              </span>
              <h3 className='base-headline-2 line-clamp-2 text-balance text-[var(--foreground-default)]'>
                {title || ''}
              </h3>
            </div> */}
      {/* <div className='flex justify-start'> */}
      {/* {!Array.isArray(courseItem?.course?.authors) || isEmpty(courseItem?.course.authors) ? ( */}
      {/* <AvatarText direction='horizontal' size='sm' avatarProps={{ color: 'neutral', size: 'sm' }} /> */}
      {/* ) : ( */}
      {/* courseItem?.course.authors.map((item) => ( */}
      {/* <Avatar */}
      {/* key={item.id} */}
      {/* // name={`${item?.firstname ?? ''} ${item?.lastname ?? ''}`} */}
      {/* // direction='horizontal' */}
      {/* size='sm' */}
      {/* // avatarProps={{ color: 'neutral', size: 'sm' }} */}
      {/* /> */}
      {/* )) */}
      {/* )} */}
      {/* </div> */}
      {/* <div className='flex justify-start gap-4'>
              <div className='base-footnote flex items-center gap-1.5 text-[var(--foreground-muted)]'>
                <User variant='Bold' size={16} />
                <span className='h-full'>{`${courseItem?.course?.enrollments_number ?? 12}K`}</span>
              </div>
              <div className='base-footnote flex items-center gap-1.5 text-[var(--foreground-muted)]'>
                <StarBold />
                <span className='h-full'>{courseItem?.course?.average_rating || 0}</span>
              </div>
              <div className='base-footnote flex items-center gap-1.5 text-[var(--foreground-muted)]'>
                <Clock variant='Bold' size={16} />
                <span className='h-full'>{`${12}H`}</span>
              </div>
              <div className='base-footnote flex items-center gap-1.5 text-[var(--foreground-muted)]'>
                <MedalStar variant='Bold' size={16} />
              </div>
            </div>
          </div> */}
      {/* <div className='mt-auto flex items-center justify-start gap-2'> */}
      {/* {free ? ( */}
      {/* <span className='base-headline-1 uppercase text-[var(--success-default)]'>Free</span> */}
      {/* ) : discount ? ( */}
      {/* <> */}
      {/* <span className='base-headline-1 uppercase leading-none text-[var(--foreground-default)]'> */}
      {/* 200 000 UZS */}
      {/* {courseItem?.course?.price_str} */}
      {/* </span> */}
      {/* <span className='base-body relative leading-none text-[var(--foreground-soft)] opacity-50 before:absolute before:left-0 before:right-0 before:top-1/2 before:h-px before:w-full before:translate-y-1/2 before:bg-[var(--foreground-soft)]'> */}
      {/* 400 000 UZS */}
      {/* {courseItem?.course?.price_str} */}
      {/* </span> */}
      {/* </> */}
      {/* ) : ( */}
      {/* <span className='base-headline-1 uppercase text-[var(--foreground-default)]'> */}
      {/* {courseItem?.course?.price_str} */}
      {/* </span> */}
      {/* )} */}
      {/* </div> */}
      {/* </div> */}
      {/* <div className='absolute right-2 top-2 z-10'> */}
      {/* <ButtonFavorite /> */}
      {/* </div> */}
      {/* </Link> */}
    </>
  )
}

export { CourseCard }
