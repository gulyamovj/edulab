'use client'

import { More2 } from 'iconsax-react'

import { definitions } from '../types/schema'
import { ButtonIcon } from '@src/new_components'

type Props = {
  item: definitions['EnrollmentInfoDTO']
}

function CourseProgressCard({ item }: Props) {
  return (
    <div className='flex min-h-[144px] justify-between gap-6 rounded-xl border-2 border-[var(--border-muted)] p-4'>
      <div className='flex flex-grow gap-4'>
        <img
          className='rounded object-cover'
          width='130'
          height='112'
          src={item.course?.cover_image?.original_url || 'https://via.placeholder.com/130x112'}
          alt='Placeholder image'
        />

        <div className='flex w-full flex-col justify-between'>
          <div className='flex w-full flex-col gap-[2px]'>
            <div className='base-caption-3 text-[var(--foreground-muted)]'>{item.course?.title || ''}</div>

            <h2 className='font-medium text-[var(--foreground-default)]'>{item.course?.short_description || ''}</h2>
          </div>

          <div className='flex w-full flex-col gap-[10px]'>
            <div className='base-caption-2'>25% complete</div>

            <div className="relative h-1 w-full rounded bg-[var(--background-surface-4)] after:absolute after:left-0 after:top-0 after:h-1 after:w-[25%] after:rounded after:bg-[var(--accent-default)] after:content-['']" />
          </div>
        </div>
      </div>

      <div className='min-h-full w-[2px] bg-[var(--border-muted)]' />

      <div className='flex w-full max-w-[280px] shrink-0 flex-col justify-between gap-4'>
        <div className='flex w-full gap-[2px]'>
          <div className='flex flex-grow flex-col gap-[2px]'>
            <div className='base-caption-3 font-medium uppercase text-[var(--foreground-muted)]'>Next</div>

            <div className='text-[13px] font-bold leading-4 text-[var(--foreground-default)]'>
              1.3 Using the Focused and Diffuse Modes Or, a Little Dali will do You
            </div>

            <div className='base-caption-3 font-medium uppercase text-[var(--foreground-muted)]'>Step - 3</div>
          </div>

          <ButtonIcon className='shrink-0' variant='ghost-neutral' size='sm' icon={<More2 />} />
        </div>

        {/* {item.course?.launch_url ? (
          <Button asChild className='w-full' variant='outline-accent' size='md'>
            <Link target='_blank' to={item.course?.launch_url}>
              Continue
            </Link>
          </Button>
        ) : null} */}
      </div>
    </div>
  )
}

export default CourseProgressCard
