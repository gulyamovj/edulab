import { useSignal } from '@hooks'
import { definitions } from '@schema'
import { CourseCardDefault, Button } from '@new_components'
import { SignalConsumer } from '@src/components'
import { useTranslation } from 'react-i18next'
import { Data } from '@helpers/httpClient'
import { Link } from '@tanstack/react-router'
import { toast } from 'sonner'
import { publicApi } from '../api'
import { useEffect } from 'react'

// const router = getRouteApi('/mainLayout/main')

export default function PublicCourseList() {
  const { t } = useTranslation()
  // const navigate = router.useNavigate()
  // const searchParams = router.useSearch({
  //   select(state) {
  //     if (
  //       'category' in state &&
  //       state.category &&
  //       (typeof state.category === 'string' || typeof state.category === 'number')
  //     ) {
  //       return { category: isNaN(+state.category) ? state.category : +state.category }
  //     }
  //     return {}
  //   },
  // })

  const courseAllSignal = useSignal<Data<definitions['CoursePublicInfoDTO'][] | null>>({
    data: null,
    status: 'idle',
    error: null,
  })
  // const categoryAllSignal = useSignal<Data<definitions['CategoryInfoDTO'][] | null>>({
  //   data: null,
  //   status: 'idle',
  //   error: null,
  // })

  useEffect(() => {
    fetchCourses()
    // changeSignalStatus(categoryAllSignal, 'loading')
    // categoryApi('all', 'get')
    //   .then(({ data }) => {
    //     changeSignalStatus(categoryAllSignal, 'idle', { data })
    //   })
    //   .catch((error) => {
    //     toast.error(error?.data?.message || t('error'), {
    //       position: 'top-right',
    //       richColors: true,
    //     })
    //     changeSignalStatus(categoryAllSignal, 'idle', { error })
    //   })
  }, [])

  function fetchCourses() {
    // function fetchCourses(value: { category?: string | number }) {
    courseAllSignal((draft) => {
      draft.status = draft.data ? 'fetching' : 'loading'
      draft.isFetching = !!draft.data
      draft.isIdle = false
      draft.isLoading = !draft.data
    })

    publicApi('course/all', 'get', {
      // params: {
      //   category_id: value.category,
      // },
    })
      .then(({ data }) => {
        courseAllSignal((draft) => {
          draft.status = 'idle'
          draft.data = data
          draft.isLoading = false
          draft.isFetching = false
          draft.isIdle = true
        })
      })
      .catch((error) => {
        toast.error(error?.data?.message || t('error'), {
          position: 'top-right',
          richColors: true,
        })
        courseAllSignal((draft) => {
          draft.status = 'idle'
          draft.error = error
          draft.isLoading = false
          draft.isFetching = false
          draft.isIdle = true
        })
      })
  }

  // const updateQuery = (value?: string | null) => {
  //   if (!value) {
  //     navigate({ search: () => ({}) })
  //     return {}
  //   }
  //   navigate({ search: () => ({ category: value }) })
  //   return { category: value }
  // }

  return (
    <>
      <div className='flex'>
        <h2 className='base-title-1 text-[--foreground-default]'>{t('ourCourses')}</h2>
      </div>

      {/* <div className='flex justify-start'> */}
      {/* <SignalConsumer signal={categoryAllSignal}>
          {({ value: { data } }) => {
            return (
              <ChipGroup
                // value={searchParams.category ? `${searchParams.category}` : '-1'}
                value='-1'
                onValueChange={(val) => {
                  const updated = updateQuery(val === '-1' ? null : val)
                  fetchCourses(updated)
                }}
                className='flex gap-[--space-x2]'
              >
                <Chip key='all' value='-1' variant='outline'>
                  {t('all')}
                </Chip>

                {data?.map((item) => (
                  <Chip key={item.id} value={`${item.id}`} variant='outline'>
                    {item.title}
                  </Chip>
                ))}
              </ChipGroup>
            )
          }}
        </SignalConsumer> */}
      {/* </div> */}

      <div className='grid grid-cols-1 gap-[--space-x4] sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
        <SignalConsumer signal={courseAllSignal}>
          {({ value: { data, isLoading } }) =>
            data?.map((item) => (
              <Link
                preload={false}
                className='focus-soft rounded-xl'
                key={item.title}
                to='/main/course-overview/$id'
                params={{ id: `${item.id}` }}
              >
                <CourseCardDefault course={item} bordered loading={isLoading!} />
              </Link>
            ))
          }
        </SignalConsumer>
      </div>
      {/*<div className='flex gap-[--space-x4]'>
        <Button variant='outline-accent' size='lg'>
          {t('showAll')}
        </Button>
      </div>*/}
    </>
  )
}
