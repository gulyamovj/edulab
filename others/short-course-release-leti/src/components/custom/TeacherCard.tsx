import { StarBold } from '@assets/icons'

const TeacherCard = () => {
  return (
    <div className='flex min-w-[250px] items-start gap-3 rounded-lg border-2 border-[var(--border-muted)] bg-[var(--background-surface-1)] p-3'>
      <img
        width={80}
        height={80}
        className='rounded object-cover'
        src='/assets/images/examples/avatar-thumbnail.png'
        alt='Teacher photo'
      />
      <div className='flex min-h-full flex-1 flex-col gap-4'>
        <div className='flex flex-col gap-1'>
          <h3 className='base-headline-1 text-[var(--foreground-default)]'>
            Leslie Alexander
          </h3>
          <span className='base-footnote text-[var(--foreground-muted)]'>
            Project Manager
          </span>
        </div>
        <div className='mt-auto flex justify-between gap-4'>
          <span className='base-footnote text-[var(--foreground-muted)]'>
            5 courses
          </span>
          <div className='flex items-center gap-1'>
            <span className='inline-flex items-center justify-center text-[var(--warning-default)]'>
              <StarBold />
            </span>
            <span className='base-footnote text-[var(--foreground-muted)]'>
              4.8
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export { TeacherCard }
