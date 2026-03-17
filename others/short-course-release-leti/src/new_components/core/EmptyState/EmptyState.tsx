type EmptyStateProps = {
  image?: React.ComponentType
  title?: string
  description?: string
}

export function EmptyState({ image: Image, title, description }: EmptyStateProps) {
  return (
    <div className='card flex min-h-full flex-col items-center justify-center rounded-lg bg-[--background-surface-1] px-[--space-x4] py-[--space-x10]'>
      <div className='card__wrapper flex flex-col gap-[--space-x6]'>
        {Image && (
          <div className='mx-auto w-full max-w-[172px]'>
            <Image />
          </div>
        )}
        <div className='flex flex-col gap-[--space-x2] text-balance text-center'>
          {title && <h2 className='base-title-2 text-[--foreground-default]'>{title}</h2>}
          {description && <p className='base-paragraph-1 text-[--foreground-soft]'>{description}</p>}
        </div>
      </div>
    </div>
  )
}
