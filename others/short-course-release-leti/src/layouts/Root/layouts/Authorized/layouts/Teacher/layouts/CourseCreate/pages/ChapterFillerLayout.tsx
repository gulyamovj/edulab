import ChapterContentSidebar from '@/modules/CourseCreate/components/ChapterContentSidebar'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/new_components'
import { Outlet } from '@tanstack/react-router'
import { createContext, useContext } from 'react'
import { useTranslation } from 'react-i18next'
import { CourseCreateCtx } from './CreatedCourseLayoutPage'
import { definitions } from '@/types/schema'
import { MainPendingComponent } from '@/layouts/Root/layouts/Public/layouts/Main/components/MainPendingComponent'
import { useSignal } from '@/hooks'
import { SignalConsumer } from '@/components'

export const ChapterFillerCtx = createContext<{
  // currChapterSignal: Target<CurrChapterSignalType> | null
  chaptersData: definitions['ChapterWithTopicInfoDTO'][]
}>({
  // currChapterSignal: null,
  chaptersData: [],
})

export default function ChapterFillerLayout() {
  const { t } = useTranslation()

  // Context data
  const { courseInfoData } = useContext(CourseCreateCtx)
  const chaptersData = courseInfoData?.chapters || []
  const loadingSignal = useSignal<{ chapterContentLoading: boolean }>({ chapterContentLoading: false })

  return (
    <ChapterFillerCtx.Provider value={{ chaptersData }}>
      <div className='flex h-full w-full pl-[20rem]'>
        <ChapterContentSidebar loadingSignal={loadingSignal} />

        <div className='page__content grow'>
          <div className='page__title pb-[--space-x4] pt-[--space-x8]'>
            <div className='container-720'>
              <div className='flex flex-col gap-[--space-x5]'>
                <div className='breadcrumbs'>
                  <Breadcrumb>
                    <BreadcrumbList>
                      <BreadcrumbItem>
                        <BreadcrumbLink to='/main'>{t('home')}</BreadcrumbLink>
                      </BreadcrumbItem>

                      <BreadcrumbSeparator />

                      <BreadcrumbItem>
                        <BreadcrumbPage>{t('teaching')}</BreadcrumbPage>
                      </BreadcrumbItem>
                    </BreadcrumbList>
                  </Breadcrumb>
                </div>

                <h1 className='base-accent-title-2 text-[--foreground-default]'>Lesson content</h1>
              </div>
            </div>
          </div>

          <SignalConsumer signal={loadingSignal}>
            {({ value: { chapterContentLoading } }) => {
              return chapterContentLoading ? <MainPendingComponent /> : <Outlet />
            }}
          </SignalConsumer>
        </div>
      </div>
    </ChapterFillerCtx.Provider>
  )
}
