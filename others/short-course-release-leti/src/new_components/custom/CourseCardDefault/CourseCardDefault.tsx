import * as React from 'react'
import { AvatarImagePlaceholder, CourseImagePlaceholder } from '@src/assets/images'
import { useSignal } from '@hooks'
import { Avatar, AvatarGroup, Skeleton } from '@new_components'
import { definitions } from '@schema'
import { SignalConsumer } from '@src/components'
import { courseApi } from '@src/modules/Course/api'
import { cn } from '@src/utils'
import { Clock, Heart, MedalStar, Star1, User } from 'iconsax-react'
import { propOr } from 'ramda'
import { useTranslation } from 'react-i18next'

type Props = {
  course: definitions['CourseInfoDTO'] | definitions['CourseForStudentInfoDTO']
  bordered?: boolean
  loading: boolean
}

function hasDisplayValue(value: unknown) {
  if (typeof value === 'number') return true
  if (typeof value === 'string') return value.trim().length > 0
  return value != null
}

export function CourseCardDefault({ bordered, loading, course }: Props) {
  const { t } = useTranslation()
  const [imageError, setImageError] = React.useState(false)
  const coverImageUrl = course.cover_image?.original_url || course.cover_image?.url
  const authors = course.authors || []
  const singleAuthor = authors.length === 1 ? authors[0] : null
  const hasEnrolled = !!course.has_enrolled
  const favoriteSignal = useSignal({
    loading: false,
    isFavorite: !!course?.is_favorite,
  })

  React.useEffect(() => {
    favoriteSignal((draft) => {
      draft.loading = false
      draft.isFavorite = !!course?.is_favorite
    })
  }, [course?.id, course?.is_favorite, favoriteSignal])

  React.useEffect(() => {
    setImageError(false)
  }, [course?.id, coverImageUrl])

  const getAvatarUrl = (avatar?: { url?: string; original_url?: string } | null) =>
    avatar?.original_url || avatar?.url || AvatarImagePlaceholder

  //const toggleFavorite = (e: React.MouseEvent) => {
  //  e.preventDefault()
  //  e.stopPropagation()
  //  favoriteSignal((draft) => {
  //    draft.loading = true
  //  })
  //  courseApi('add-to-favorites', 'post', {
  //    data: {
  //      course_id: course.id,
  //    },
  //  })
  //    .then(({ data: isFav }) => {
  //      favoriteSignal((draft) => {
  //        draft.loading = false
  //        draft.isFavorite = isFav
  //      })
  //    })
  //    .catch(() => {
  //      favoriteSignal((draft) => {
  //        draft.loading = false
  //      })
  //    })
  //}

  return (
    <article
      className={cn(
        'group flex h-[340px] flex-col gap-[--space-x4] rounded-xl border-2 border-transparent bg-[--background-surface-1] p-[--space-x4]',
        bordered && 'border-[--border-muted]',
      )}
    >
      <div className='thumbnail relative h-[140px] w-full shrink-0 rounded bg-[--neutral-container-default]'>
        <Skeleton loading={loading} className={cn('h-[140px] w-full object-cover')} />
        <img
          className={cn(loading ? 'sr-only' : 'h-full w-full rounded object-cover')}
          src={imageError || !coverImageUrl ? CourseImagePlaceholder : coverImageUrl}
          alt='Course thumbnail'
          onError={() => setImageError(true)}
        />
        {/*<SignalConsumer signal={favoriteSignal}>
          {({ value: { isFavorite, loading } }) => (
            <button
              type='button'
              disabled={loading}
              onClick={toggleFavorite}
              className={cn(
                'focus-contrast icon invisible absolute -right-[--space-x2] -top-[--space-x2] z-10 size-[--size-36] cursor-pointer rounded-full border-2 border-[--background-surface-1] bg-[--background-surface-3] text-[--foreground-default] transition-all group-hover:visible [&_svg]:size-[--size-20]',
                'hover:bg-[--background-surface-4] focus-visible:bg-[--background-surface-4]',
                isFavorite && 'text-[--error-default]',
              )}
            >
              <span className='sr-only'>{t('toFavorites')}</span>

              <Heart variant={isFavorite ? 'Bold' : 'Outline'} />
            </button>
          )}
        </SignalConsumer>*/}
      </div>

      <div className='details flex h-full flex-col justify-between'>
        <div className='flex flex-col gap-[--space-x3]'>
          <div className='flex flex-col gap-[--space-0-5]'>
            <Skeleton loading={loading} className={cn('h-1 w-1/5')} />

            <span className={cn(loading ? 'sr-only' : 'base-caption-3 text-[--foreground-muted]')}>
              {course.category?.title || ''}
            </span>

            <Skeleton loading={loading} className={cn('h-2 w-1/3')} />

            <h3 className={cn(loading ? 'sr-only' : 'base-headline-2 line-clamp-2 text-[--foreground-default]')}>
              {course.title || ''}
            </h3>
          </div>

          {!authors.length ? null : singleAuthor ? (
            <div className='flex items-center gap-[--space-x2]'>
              <Avatar
                key={singleAuthor.id}
                size='md'
                bordered
                loading={loading}
                fallback={`${propOr('', 'lastname', singleAuthor)} ${propOr('', 'firstname', singleAuthor)}`}
                src={getAvatarUrl(singleAuthor.avatar)}
              />
              <span className='base-paragraph-2 text-[--foreground-default]'>
                {`${propOr('', 'lastname', singleAuthor)} ${propOr('', 'firstname', singleAuthor)}`.trim()}
              </span>
            </div>
          ) : (
            <AvatarGroup>
              {authors.map((author) => (
                <Avatar
                  key={author.id}
                  size='md'
                  bordered
                  loading={loading}
                  fallback={`${propOr('', 'lastname', author)} ${propOr('', 'firstname', author)}`}
                  src={getAvatarUrl(author.avatar)}
                />
              ))}
            </AvatarGroup>
          )}

          <div className='flex items-center gap-[--space-x4]'>
            {!('enrolled_users' in course) || !hasDisplayValue(course.enrolled_users) ? null : (
              <div className='flex items-center gap-[--space-x1-5] text-[--foreground-muted]'>
                <User size='16' variant='Bold' />
                <span className='base-footnote'>{course.enrolled_users}</span>
              </div>
            )}

            {!('rating' in course) || !hasDisplayValue(course.rating) ? null : (
              <div className='flex items-center gap-[--space-x1-5] text-[--foreground-muted]'>
                <Star1 size='16' variant='Bold' />
                <span className='base-footnote'>{course.rating}</span>
              </div>
            )}

            {!('time_to_complete' in course) || !hasDisplayValue(course.time_to_complete) ? null : (
              <div className='flex items-center gap-[--space-x1-5] text-[--foreground-muted]'>
                <Clock size='16' variant='Bold' />
                <span className='base-footnote'>{course.time_to_complete}</span>
              </div>
            )}

            {/*<div className='flex items-center gap-[--space-x1-5] text-[--foreground-muted]'>
              <MedalStar size='16' variant='Bold' />
            </div>*/}
          </div>
        </div>

        <div className='base-headline-1 flex gap-[--space-x2] text-[--foreground-default]'>
          {hasEnrolled ? (
            <span className='text-[--foreground-muted]'>{t('youAreEnrolled')}</span>
          ) : (
            <>
              {'price' in course ? (
                !course.price ? (
                  <span className='text-[--success-default]'>{t('free')}</span>
                ) : (
                  <span>{course.price}</span>
                )
              ) : null}

              {'price_old' in course ? (
                <span className='base-text text-[--foreground-soft] line-through'>{course.price_old as string}</span>
              ) : null}
            </>
          )}
        </div>
      </div>
    </article>
  )
}
