import { Button, ButtonIcon } from '@/new_components'
import { Edit2, Play } from 'iconsax-react'
import { useContext } from 'react'
import { useTranslation } from 'react-i18next'
import { getRouteApi } from '@tanstack/react-router'
import { Target } from '@/hooks'
import { SignalConsumer } from '@/components'
import { useLocation } from '@tanstack/react-router'
import { CourseCreateCtx } from '@/layouts/Root/layouts/Authorized/layouts/Teacher/layouts/CourseCreate/pages/CreatedCourseLayoutPage'

// CHANGED: Updated route path to reflect new PublicLayout hierarchy
const route = getRouteApi('/authorizedLayout/teacherLayout/course/create/$id')

type Props = {
  onSave: () => void
  loadingSignal: Target<{ saveLoading: boolean }>
}

export default function FloatingPanel({ onSave, loadingSignal }: Props) {
  const { t } = useTranslation()
  const { courseInfoData } = useContext(CourseCreateCtx)
  const navigate = route.useNavigate()
  const pathname = useLocation({
    select: (location) => location.pathname,
  })

  return (
    <div className='floating__panel fixed bottom-[--space-x8] left-[calc((100%-var(--sidebar-width)-var(--container-md-width))/2+var(--container-md-width)/2+var(--sidebar-width))] z-30 inline-flex w-fit -translate-x-1/2 items-center gap-[--space-x6] rounded-full bg-[--neutral-container-default] p-[--space-x2] backdrop-blur'>
      <div className='flex items-center gap-[--space-x1-5]'>
        <ButtonIcon
          variant={pathname.includes('/preview') ? 'secondary-accent' : 'primary-accent'}
          size='md'
          className='rounded-full'
          onClick={() => {
            navigate({
              to: '/course/create/$id/details',
              params: { id: `${courseInfoData?.id ?? 0}` },
            })
          }}
          icon={<Edit2 />}
        />

        <ButtonIcon
          variant={pathname.includes('/preview') ? 'primary-accent' : 'secondary-accent'}
          size='md'
          className='rounded-full'
          onClick={() => {
            navigate({
              to: '/course/create/$id/preview',
              params: { id: `${courseInfoData?.id ?? 0}` },
            })
          }}
          icon={<Play />}
        />
      </div>

      <SignalConsumer signal={loadingSignal}>
        {({ value: { saveLoading } }) => (
          <div className='flex items-center'>
            <Button
              variant='primary-accent'
              className='min-w-[132px] rounded-full'
              size='md'
              onClick={onSave}
              loading={saveLoading}
            >
              {t('saveChanges')}
            </Button>
          </div>
        )}
      </SignalConsumer>
    </div>
  )
}
