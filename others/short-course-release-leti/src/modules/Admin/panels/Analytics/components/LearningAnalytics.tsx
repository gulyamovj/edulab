import { useContext, useEffect } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { getQuery } from '@utils'

import { AdminPanelCtx } from '@src/modules/Admin/contexts/AdminPanelCtx'
import { useTranslation } from 'react-i18next'
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator, EmptyState } from '@/new_components'
import { ComingSoon } from '@/assets/images/illustrations'
import { SignalConsumer } from '@/components'
import { AnalyticsDataTable } from './DataTable/AnalyticsDataTable'

export type FormFields = {
  page: number
  sort: string
  size: number
  search: string
  role: { label: string; value: number }[]
  department: { label: string; value: number }[]
  course: { label: string; value: number }[]
  status: { label: string; value: string }[]
}

const defaultValues = {
  page: 0,
  sort: '',
  size: 10,
  search: '',
  course: [],
  status: [],
  department: [],
  role: [],
}

export default function LearningAnalytics() {
  const { t } = useTranslation()
  const ctx = useContext(AdminPanelCtx)
  const enrollmentListSignal = ctx.enrollmentListSignal!
  const fetchEnrollmentList = ctx.fetchEnrollmentList!

  const filterFormMethods = useForm<FormFields>({ defaultValues })

  useEffect(() => {
    const params = getQuery()
    fetchEnrollmentList({ ...params, size: +params.size || 10 }).then((data) => {
      const values: Record<string, unknown> = filterFormMethods.getValues()
      for (const key in data?.params) {
        values[key] = data.params[key]
        filterFormMethods.reset(values)
      }
    })
  }, [])

  return (
    <section className='flex h-full min-h-full w-full flex-col pb-[--space-x10]'>
      {/* Page title */}
      <div className='flex w-full flex-col gap-[--space-1] py-[--space-x4]'>
        <div className='container-fluid flex flex-col gap-[--space-x5] px-[--space-x4] lg:px-[--space-x10]'>
          <div className='breadcrumbs'>
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink to='/main'>{t('home')}</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{t('admin')}</BreadcrumbPage>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{t('learningAnalytics')}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className='flex items-center gap-[--space-x2]'>
            <h2 className='base-accent-title-2 text-[--foreground-default]'>{t('learningAnalytics')}</h2>
          </div>
        </div>
      </div>

      {/* Content */}

      <div className='flex flex-col gap-[--space-x2] py-[--space-x2-5]'>
        <div className='container-fluid flex flex-col gap-[--space-x4] px-[--space-x10]'>
          {/*<EmptyState image={ComingSoon} title={t('comingSoon')} description={t('comingSoonDesc')} />*/}
          <FormProvider {...filterFormMethods}>
            <SignalConsumer signal={enrollmentListSignal}>
              {({ value: { data: pagedData, isLoading } }) => (
                <AnalyticsDataTable pagedData={pagedData} loading={!!isLoading} />
              )}
            </SignalConsumer> 
          </FormProvider>
        </div>
      </div>
    </section>
  )
}
