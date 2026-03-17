import { useSignal } from '@hooks'
import { useEffect } from 'react'
import { definitions } from '@schema'
import { getQuery } from '@utils'
import {
  CourseCardDefault,
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationButton,
  PaginationNext,
  PaginationPrevious,
} from '@src/new_components'
import { SignalConsumer } from '@src/components'
import { useTranslation } from 'react-i18next'
import { categoryApi } from '@src/modules/Category/api'
import { Data } from '@helpers/httpClient'
import { Link } from '@tanstack/react-router'
import { toast } from 'sonner'
import { changeSignalStatus } from '@helpers/changeSignalStatus'
import { getRouteApi } from '@tanstack/react-router'
import { courseApi } from '@src/modules/Course/api'

// CHANGED: Updated route path to reflect new AuthorizedLayout hierarchy
const router = getRouteApi('/authorizedLayout/learnerLayout/learner/main')

function CourseList() {
  const { t } = useTranslation()
  const params = router.useSearch()
  const navigate = router.useNavigate()

  const courseListSignal = useSignal<Data<definitions['PageableContentDTO«List«CourseInfoDTO»»'] | null>>({
    data: null,
    status: 'idle',
    error: null,
  })
  const categoryAllSignal = useSignal<Data<definitions['CategoryInfoDTO'][] | null>>({
    data: null,
    status: 'idle',
    error: null,
  })

  useEffect(() => {
    fetchCourses(params)
    changeSignalStatus(categoryAllSignal, 'loading')
    categoryApi('all', 'get')
      .then(({ data }) => {
        changeSignalStatus(categoryAllSignal, 'idle', { data })
      })
      .catch((error) => {
        toast.error(error?.data?.message || t('error'), {
          position: 'top-right',
          richColors: true,
        })
        changeSignalStatus(categoryAllSignal, 'idle', { error })
      })
  }, [])

  function fetchCourses(params: { page?: number; search: string }) {
    navigate({ search: () => ({ search: params.search, page: params.page || 0 }) })
    courseListSignal((draft) => {
      draft.status = draft.data ? 'fetching' : 'loading'
      draft.isFetching = !!draft.data
      draft.isIdle = false
      draft.isLoading = !draft.data
    })

    courseApi('', 'get', {
      params,
    })
      .then(({ data }) => {
        courseListSignal((draft) => {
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
        courseListSignal((draft) => {
          draft.status = 'idle'
          draft.error = error
          draft.isLoading = false
          draft.isFetching = false
          draft.isIdle = true
        })
      })
  }

  return (
    <div className='flex flex-col gap-[--space-x6]'>
      <div className='flex items-center gap-[--space-x2]'>
        <h2 className='base-title-1 text-[--foreground-default]'>{t('ourCourses')}</h2>
      </div>

      <div className='grid grid-cols-1 gap-[--space-x4] sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
        <SignalConsumer signal={courseListSignal}>
          {({ value: { data, isLoading } }) =>
            data?.content?.map((item) => (
              <Link
                preload={false}
                className='focus-soft rounded-xl'
                key={item.id}
                to='/course-overview/$id'
                params={{ id: `${item.id}` }}
              >
                <CourseCardDefault course={item} bordered loading={isLoading!} />
              </Link>
            ))
          }
        </SignalConsumer>
      </div>

      {/*<div>
        <Pagination>
          <PaginationContent>
            <SignalConsumer signal={courseListSignal}>
              {({ value: { data } }) => {
                const totalPages = data?.total_pages || 0
                const pageNumber = (data?.pageable?.pageNumber || 0) + 1
                return (
                  <>
                    {pageNumber > 1 ? (
                      <PaginationItem>
                        <PaginationPrevious
                          onClick={() => {
                            const params = getQuery()
                            fetchCourses({ ...params, search: params.search, page: pageNumber - 2 })
                          }}
                        />
                      </PaginationItem>
                    ) : null}
                    {totalPages > 3 && pageNumber >= 3 ? (
                      <PaginationItem>
                        <PaginationEllipsis />
                      </PaginationItem>
                    ) : null}

                    {Array.from({ length: totalPages > 3 ? 3 : totalPages }, (_, index) => {
                      return totalPages <= 1
                        ? 1
                        : index + pageNumber - (totalPages - pageNumber === 0 ? 2 : pageNumber <= 1 ? 0 : 1)
                    }).map((page) => {
                      const isActive = pageNumber === page
                      return (
                        <PaginationItem key={page}>
                          <PaginationButton
                            onClick={() => {
                              const params = getQuery()
                              fetchCourses({ ...params, search: params.search, page: page - 1 })
                            }}
                            isActive={isActive}
                            disabled={isActive}
                          >
                            {page}
                          </PaginationButton>
                        </PaginationItem>
                      )
                    })}
                    {totalPages > 3 && totalPages - pageNumber >= 2 ? (
                      <PaginationItem>
                        <PaginationEllipsis />
                      </PaginationItem>
                    ) : null}
                    {pageNumber < totalPages ? (
                      <PaginationItem>
                        <PaginationNext
                          onClick={() => {
                            const params = getQuery()
                            fetchCourses({ ...params, search: params.search, page: pageNumber })
                          }}
                        />
                      </PaginationItem>
                    ) : null}
                  </>
                )
              }}
            </SignalConsumer>
          </PaginationContent>
        </Pagination>
      </div>*/}
    </div>
  )
}

export default CourseList
