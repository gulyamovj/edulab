import { definitions } from '@schema'
import { Skeleton } from '@src/new_components'
import { cn } from '@src/utils'
import { Record, TickCircle } from 'iconsax-react'
import { useTranslation } from 'react-i18next'

type Props = {
  stats: definitions['LearningStatisticsInfoDTO'] | null
  loading: boolean
}

export default function ProgressStats({ stats, loading }: Props) {
  const { t } = useTranslation()

  return (
    <div className='statistics'>
      <div className='flex flex-col gap-[--space-x3]'>
        <h2 className='base-title-3 text-[--foreground-default]'>{t('learningStatistics')}</h2>
        <div className='grid grid-cols-1 gap-[--space-x3] lg:grid-cols-4 lg:gap-[--space-x6]'>
          <Skeleton loading={loading} className='h-[104px] w-[262px]' />
          <Skeleton loading={loading} className='h-[104px] w-[262px]' />
          <Skeleton loading={loading} className='h-[104px] w-[262px]' />
          <Skeleton loading={loading} className='h-[104px] w-[262px]' />
          <div className='col-span-1 flex min-h-full flex-col gap-[--space-x4] rounded-lg border-2 border-[--border-muted] bg-[--background-surface-1] p-[--space-x4]'>
            <div className='week flex items-start justify-between gap-[--space-x2]'>
              {stats?.streak.days
                ? Object.keys(stats.streak.days)?.map((key) => {
                    const hasAttended = stats.streak.days[key as keyof typeof stats.streak.days]
                    return (
                      <div key={key} className='week-day flex flex-col items-center justify-center gap-[--space-1]'>
                        <span
                          className={cn('icon', hasAttended ? 'text-[--success-default]' : 'text-[--border-muted]')}
                        >
                          {hasAttended ? (
                            <TickCircle variant='Bold' size={16} />
                          ) : (
                            <Record variant='Linear' size={16} />
                          )}
                        </span>
                        <span className='base-caption-2 text-[--foreground-soft]'>
                          {t(key.substring(0, 3) as 'mon')}
                        </span>
                      </div>
                    )
                  })
                : null}
            </div>
            <p className='custom-paragraph-1 mt-auto text-[--foreground-default]'>
              {t('youreOnAStreak', { daysCount: 15 })}
            </p>
          </div>
          <div className='col-span-1 flex min-h-full flex-col gap-[--space-x4] rounded-lg border-2 border-[--border-muted] bg-[--background-surface-1] p-[--space-x4]'>
            <span className='base-caption-1-caps text-[--foreground-soft]'>{t('totalLearningTime')}</span>
            <p className='custom-paragraph-1 mt-auto text-[--foreground-default]'>{stats?.total_time_learning || ''}</p>
          </div>
          <div className='col-span-1 flex min-h-full flex-col gap-[--space-x4] rounded-lg border-2 border-[--border-muted] bg-[--background-surface-1] p-[--space-x4]'>
            <span className='base-caption-1-caps text-[--foreground-soft]'>{t('coursesInProgress')}</span>
            <p className='custom-paragraph-1 mt-auto text-[--foreground-default]'>{stats?.in_progress || ''}</p>
          </div>
          <div className='col-span-1 flex min-h-full flex-col gap-[--space-x4] rounded-lg border-2 border-[--border-muted] bg-[--background-surface-1] p-[--space-x4]'>
            <span className='base-caption-1-caps text-[--foreground-soft]'>{t('coursesCompleted')}</span>
            <p className='custom-paragraph-1 mt-auto text-[--foreground-default]'>{stats?.completed || ''}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
