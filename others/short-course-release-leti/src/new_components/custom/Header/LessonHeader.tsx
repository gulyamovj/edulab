import { Fragment, useContext, useEffect, useSyncExternalStore } from 'react'
import { SignalConsumer } from '@src/components'
import { CircleProgress, HeaderLogo, Separator, Skeleton } from '@new_components'
import { useTranslation } from 'react-i18next'

import ProfileDropdownMenu from './components/ProfileDropdownMenu'
import { CourseProgressCtx } from '@/layouts/Root/layouts/Authorized/layouts/Learner/layouts/Lesson/pages/LessonLayout'
import { cn } from '@src/utils'
import { articulateProgressApi } from '@/modules/CourseLearn/api'
import { useSignal } from '@/hooks'
import { useAuth } from '@/context/AuthProvider'
import { EventSource } from 'eventsource'
import { baseUrl } from '@/helpers/httpClient'

type ProgressType = {
  component_id: number
  content: string
  read: boolean
  title: string
  type: { label: string; value: string; icon: string; color: string }
}

export function LessonHeader() {
  const { courseProgressSignal } = useContext(CourseProgressCtx)
  const { data, isLoading } = useSyncExternalStore(
    courseProgressSignal?.pureSubscribe!,
    courseProgressSignal?.getValue!,
  )
  const userInfo = useAuth()
  const { t } = useTranslation()
  const sseSignal = useSignal<{ progress: ProgressType | null }>({ progress: null })

  useEffect(() => {
    const token = localStorage.getItem('token') || ''

    const sse =
      data?.type?.value === 'XAPI'
        ? new EventSource(`${baseUrl}/sse/course-progress?user_id=${userInfo?.id}`, {
            fetch: (input, init) =>
              fetch(input, {
                ...init,
                headers: {
                  ...init.headers,
                  Authorization: 'Bearer ' + token,
                },
              }),
          })
        : null

    if (sse) {
      sse.onopen = () => {
        data?.id && articulateProgressApi('/{courseId}', 'post', { pathParams: { courseId: data.id } })
      }

      sse.addEventListener('XAPI_COURSE_PROGRESS', (event) => {
        const res = JSON.parse(event.data)
        sseSignal((draft) => {
          draft.progress = res as ProgressType
        })
      })

      sse.onerror = () => {
        sse.close()
      }
    }

    return () => {
      sse ? sse.close() : null
    }
  }, [data])

  return (
    <Fragment>
      <header className='header fixed-top flex h-[--header-height] items-center justify-between gap-[--space-x5] border-b border-[--border-muted] bg-[--background-surface-1] px-[--space-x8]'>
        <div className='header-left flex flex-1 items-center gap-[--space-x8]'>
          <HeaderLogo maxWidth='58px' />
          <Separator className='h-[24px]' orientation='vertical' />
          <Skeleton loading={isLoading} className='h-[20px] w-[320px]' />
          <h4 className={cn(isLoading && 'sr-only', 'base-headline-1 text-[--foreground-default]')}>
            {data?.title || ''}
          </h4>
          <Skeleton loading={isLoading} className='h-[20px] w-[32px]' />

          <SignalConsumer signal={sseSignal}>
            {({ value: { progress } }) => (
              <div
                className={cn(
                  isLoading && 'sr-only',
                  'base-subhead flex items-center gap-[--space-x2-5] text-[--foreground-default]',
                )}
              >
                <span>
                  <CircleProgress
                    strokeWidth={3}
                    size={24}
                    strokeColor='--accent-default'
                    value={+(progress?.content ?? data?.overall_progress ?? 0)}
                  />
                </span>
                <span>{t('overallProgress')}:</span>
                <span>{progress?.content ?? data?.overall_progress ?? 0}%</span>
              </div>
            )}
          </SignalConsumer>
        </div>
        <div className='header-right flex flex-1 items-center justify-end gap-[--space-x8]'>
          <div className='flex items-center gap-[--space-x8]'>
            <ProfileDropdownMenu />
          </div>
        </div>
      </header>
    </Fragment>
  )
}
