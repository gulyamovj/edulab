import { cn } from '@utils'

type Props = {
  loading?: boolean
  count?: number
} & React.HTMLAttributes<HTMLDivElement>

function Skeleton({ className, loading = false, count, ...props }: Props) {
  return loading ? (
    typeof count === 'number' ? (
      Array.from({ length: count }).map((_, index) => (
        <div key={index} className={cn('animate-pulse rounded-md bg-[--background-surface-4]', className)} {...props} />
      ))
    ) : (
      <div className={cn('animate-pulse rounded-md bg-[--background-surface-4]', className)} {...props} />
    )
  ) : null
}

export { Skeleton }
