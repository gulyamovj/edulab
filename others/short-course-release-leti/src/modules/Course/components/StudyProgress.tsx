import { Button, CourseCardStudy, Link } from '@new_components'
import { Book1 } from 'iconsax-react'
import { useEffect } from 'react'
import { courseApi } from '../api'
import { useSignal } from '@hooks'
import { Data } from '@helpers/httpClient'
import { definitions } from '@schema'
import { toast } from 'sonner'
import { useTranslation } from 'react-i18next'
import { SignalConsumer } from '@src/components'
import StudyProgressEmptyState from './StudyProgressEmptyState'

function StudyProgress() {
  const { t } = useTranslation()
  const courseDataSignal = useSignal<Data<definitions['CourseForStudentInfoDTO'] | null>>({
    data: null,
    status: 'idle',
    isFetching: false,
    isLoading: false,
    isIdle: true,
    error: null,
  })

  useEffect(() => {
    courseDataSignal((draft) => {
      draft.status = 'loading'
      draft.isLoading = true
      draft.isFetching = true
    })

    courseApi('own', 'get', { queryParams: { limit: '1' } })
      .then(({ data }) => {
        courseDataSignal((draft) => {
          draft.status = 'idle'
          draft.data = data[0]
          draft.isFetching = false
          draft.isLoading = false
          draft.isIdle = true
        })
      })
      .catch((error) => {
        toast.error(error?.data?.message || t('error'), {
          position: 'top-right',
          richColors: true,
        })
        courseDataSignal((draft) => {
          draft.status = 'idle'
          draft.isFetching = false
          draft.isLoading = false
          draft.isIdle = true
          draft.error = error
        })
      })
  }, [])

  return (
    <div className='container-1200'>
      <div className='flex flex-col gap-[--space-x5]'>
        <div className='flex'>
          <h2 className='base-title-1 text-[--foreground-default]'>{t('myLearning')}</h2>
        </div>
        <SignalConsumer signal={courseDataSignal}>
          {({ value: { data, isLoading } }) => {
            return data ? (
              <>
                <CourseCardStudy course={data} loading={isLoading!} />
                <div className='flex items-center justify-center gap-[--space-x4]'>
                  <Button
                    asChild
                    className='w-full lg:w-auto'
                    variant='secondary-accent'
                    size='lg'
                    leftContent={<Book1 variant='Bold' />}
                  >
                    <Link preload={false} to='/learner/dashboard'>
                      {t('myLearning')}
                    </Link>
                  </Button>
                </div>
              </>
            ) : (
              <StudyProgressEmptyState />
            )
          }}
        </SignalConsumer>
      </div>
    </div>
  )
}

export default StudyProgress
