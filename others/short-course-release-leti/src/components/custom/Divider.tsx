import { cn } from '@utils'
import { PropsWithChildren } from 'react'

type Props = {
  position?: 'left' | 'center' | 'right'
} & PropsWithChildren

const Divider = ({ position = 'center', children = null }: Props) => {
  return (
    <span className='my-2 flex items-center'>
      <span
        className={cn(
          'h-0.5 flex-shrink flex-grow bg-[var(--border-muted)]',
          !children || position !== 'left' ? 'basis-full' : 'basis-5',
        )}
      ></span>
      {children && (
        <span className='base-paragraph-1 shrink-0 px-1.5 text-[var(--foreground-muted)]'>
          {children}
        </span>
      )}
      <span
        className={cn(
          'h-0.5 flex-shrink flex-grow bg-[var(--border-muted)]',
          !children || position !== 'right' ? 'basis-full' : 'basis-5',
        )}
      ></span>
    </span>
  )
}

export { Divider }
