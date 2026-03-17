import { Data, defaultRequestValue } from '@helpers/httpClient'
import { useSignal } from '@hooks'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  CourseCardDefault,
  CourseCardStudy,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@new_components'
import { definitions } from '@schema'
import { SignalConsumer, SignalConsumerWithSelector } from '@src/components'
import { courseApi } from '@modules/Course/api'
import { statsApi } from '@modules/Stats/api'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import ProgressStats from '../components/ProgressStats'
import { InProgressEmptyState } from '../components/InProgressEmptyState'
import { CompletedEmptyState } from '../components/CompletedEmptyState'
import { changeSignalStatus } from '@helpers/changeSignalStatus'
import { FavoritesEmptyState } from '../components/FavoritesEmptyState'

enum status {
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  //FAVORITES = 'FAVORITES',
}

const defaultValue = {
  [status.IN_PROGRESS]: defaultRequestValue(),
  [status.COMPLETED]: defaultRequestValue(),
  //[status.FAVORITES]: defaultRequestValue(),
}

export function MyLearningDashboard() {
  const { t } = useTranslation()
  const coursesSignal = useSignal<{
    [status.IN_PROGRESS]: Data<definitions['CourseForStudentInfoDTO'][] | null>
    [status.COMPLETED]: Data<definitions['CourseForStudentInfoDTO'][] | null>
    //[status.FAVORITES]: Data<definitions['CourseForStudentInfoDTO'][] | null>
  }>(defaultValue)
  const statsSignal = useSignal<Data<definitions['LearningStatisticsInfoDTO'] | null>>(defaultRequestValue)

  useEffect(() => {
    isValid('[](){}')
    fetchCourses({ status: status.IN_PROGRESS })
    changeSignalStatus(statsSignal, 'loading')

    statsApi('', 'get')
      .then(({ data }) => {
        changeSignalStatus(statsSignal, 'idle', { data })
      })
      .catch((error) => {
        changeSignalStatus(statsSignal, 'idle', { error })
      })
  }, [])

  function isValid(s: string): boolean {
    if (s.length % 2 !== 0) {
      return false
    } else {
      const mid = Math.floor(s.length / 2)
      const a = s.slice(0, mid)
      const b = s.slice(mid + 1)

      if (a !== b) {
        return false
      } else {
        return true
      }
    }
  }

  function fetchCourses(params: Record<string, string> & { status: status }) {
    coursesSignal((draft) => {
      draft[params.status].isFetching = true
      draft[params.status].isLoading = true
      draft[params.status].isIdle = false
      draft[params.status].status = 'loading'
    })
    courseApi('own', 'get', { params })
      .then(({ data }) => {
        coursesSignal((draft) => {
          draft[params.status].isFetching = false
          draft[params.status].isLoading = false
          draft[params.status].isIdle = true
          draft[params.status].status = 'idle'
          draft[params.status].data = data
        })
      })
      .catch((error) => {
        coursesSignal((draft) => {
          draft[params.status].isFetching = false
          draft[params.status].isLoading = false
          draft[params.status].isIdle = true
          draft[params.status].status = 'idle'
          draft[params.status].error = error
        })
      })
  }

  return (
    <section className='pb-[--space-x8] pt-[--space-x4]'>
      <div className='container-1200'>
        <div className='flex flex-col gap-[--space-x6]'>
          <div className='breadcrumbs'>
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink to='/main'>{t('home')}</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{t('myLearning')}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
          <div className='flex flex-col'>
            <h1 className='base-title-1 text-[--foreground-default]'>{t('myLearning')}</h1>
          </div>
          <div>
            <Tabs
              onValueChange={(value) => {
                fetchCourses({ status: value as status })
              }}
              defaultValue={status.IN_PROGRESS}
            >
              <TabsList block>
                <TabsTrigger value={status.IN_PROGRESS}>{t('inProgress')}</TabsTrigger>
                <TabsTrigger value={status.COMPLETED}>{t('completed')}</TabsTrigger>
                {/*<TabsTrigger value={status.FAVORITES}>{t('favorites')}</TabsTrigger>*/}
              </TabsList>
              <TabsContent className='py-[--space-x5]' value={status.IN_PROGRESS}>
                <SignalConsumerWithSelector
                  signal={coursesSignal}
                  selector={(selection) => selection[status.IN_PROGRESS]}
                >
                  {({ value: { isFetching, isLoading, data } }) => (
                    <div className='flex flex-col gap-[--space-x6]'>
                      <div className='flex flex-col gap-[--space-x4]'>
                        {data?.length ? (
                          data?.map((item) => (
                            <CourseCardStudy
                              key={item.id}
                              course={item}
                              bordered
                              loading={(isLoading || isFetching)!}
                            />
                          ))
                        ) : (
                          <InProgressEmptyState />
                        )}
                      </div>
                      {data?.length ? (
                        <SignalConsumer signal={statsSignal}>
                          {({ value: { data, isFetching, isLoading } }) => (
                            <ProgressStats stats={data} loading={(isLoading || isFetching)!} />
                          )}
                        </SignalConsumer>
                      ) : null}
                    </div>
                  )}
                </SignalConsumerWithSelector>
              </TabsContent>
              <TabsContent className='py-[--space-x5]' value={status.COMPLETED}>
                <SignalConsumerWithSelector
                  signal={coursesSignal}
                  selector={(selection) => selection[status.COMPLETED]}
                >
                  {({ value: { isFetching, isLoading, data } }) => (
                    <div className='flex flex-col gap-[--space-x6]'>
                      <div className='flex flex-col gap-[--space-x4]'>
                        {data?.length ? (
                          data?.map((item) => (
                            <CourseCardStudy
                              key={item.id}
                              course={item}
                              bordered
                              loading={(isLoading || isFetching)!}
                            />
                          ))
                        ) : (
                          <CompletedEmptyState />
                        )}
                      </div>
                    </div>
                  )}
                </SignalConsumerWithSelector>
              </TabsContent>
              {/*<TabsContent className='py-[--space-x5]' value={status.FAVORITES}>
                <SignalConsumerWithSelector
                  signal={coursesSignal}
                  selector={(selection) => selection[status.FAVORITES]}
                >
                  {({ value: { isFetching, isLoading, data } }) => (
                    <div className='flex flex-col gap-[--space-x6]'>
                      <div className='flex flex-col gap-[--space-x4]'>
                        {data?.length ? (
                          <div className='grid grid-cols-4 gap-[--space-x5]'>
                            {data?.map((item) => (
                              <CourseCardDefault
                                key={item.id}
                                course={item}
                                bordered
                                loading={(isLoading || isFetching)!}
                              />
                            ))}
                          </div>
                        ) : (
                          <FavoritesEmptyState />
                        )}
                      </div>
                    </div>
                  )}
                </SignalConsumerWithSelector>
              </TabsContent>*/}
            </Tabs>
          </div>
        </div>
      </div>
    </section>
  )
}
