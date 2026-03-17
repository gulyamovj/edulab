'use client'

import { Button, ButtonIcon, Progress } from '@components'
import { EllipsisVertical } from 'lucide-react'
import * as React from 'react'

const CourseStudyCard = () => {
  const [progress] = React.useState(100)
  return (
    <div className='flex h-[156px] gap-4 rounded-xl border-2 border-[var(--border-muted)] bg-[var(--background-surface-1)] p-4'>
      <div className='flex flex-1 gap-4'>
        {/*Image*/}
        <div className='w-full max-w-[150px] overflow-hidden rounded'>
          <img
            width={150}
            height={120}
            className='h-full rounded object-cover'
            src='/assets/images/examples/course-thumbnail.png'
            alt='Course Image'
          />
        </div>

        {/*Info*/}
        <div className='flex min-h-full w-full flex-col gap-4'>
          <div className='flex flex-col items-start gap-0.5'>
            <span className='base-caption-3 text-[var(--foreground-muted)]'>Management</span>
            <h4 className='base-headline-2 line-clamp-2 text-[var(--foreground-default)]'>
              The Strategy of Content Marketing
            </h4>
          </div>

          {/*Progress*/}
          <div className='mt-auto'>
            <div className='flex flex-col items-start gap-2.5'>
              <span className='base-caption-1 text-[var(--foreground-default)]'>{progress}% complete</span>
              <Progress value={progress} />
            </div>
          </div>
        </div>
      </div>

      {/*Divider*/}
      <div className='mx-2 min-h-full w-0.5 bg-[var(--border-muted)]'></div>

      {/*Right*/}
      <div className='flex min-h-full w-full max-w-[280px] flex-col gap-4'>
        <div className='flex items-start gap-0.5'>
          <div className='flex flex-col gap-0.5'>
            <span className='base-caption-3 uppercase text-[var(--foreground-muted)]'>Next</span>
            <h5 className='custom-footnote line-clamp-2 text-[var(--foreground-default)]'>
              1.3 Using the Focused and Diffuse Modes Or, a Little Dali will do You
            </h5>
            <span className='base-caption-3 uppercase text-[var(--foreground-muted)]'>Step - 3</span>
          </div>
          <div>
            <ButtonIcon size={'sm'} variant={'ghost-neutral'} icon={EllipsisVertical} />
          </div>
        </div>

        <div className='mt-auto flex flex-col gap-2'>
          <Button variant={'outline-accent'} className='w-full' size={'md'}>
            Continue
          </Button>
        </div>
      </div>
    </div>
  )
}

export { CourseStudyCard }
