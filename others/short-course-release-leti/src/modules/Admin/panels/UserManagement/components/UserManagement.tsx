import { useTranslation } from 'react-i18next'
import { useContext, useEffect } from 'react'
import { SignalConsumer } from '@src/components'
import { FormProvider, useForm } from 'react-hook-form'
import { getQuery } from '@src/utils'
import { AdminPanelCtx } from '@src/modules/Admin/contexts/AdminPanelCtx'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@src/new_components'
import { UserManagementDataTable } from './DataTable/UserManagementDataTable'

export type FormFields = {
  page: number
  sort: string
  size: number
  search: string
  department: { label: string; value: number }[]
  role: { label: string; value: string }[]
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
  role: [],
  department: [],
}

export default function UserManagement() {
  const { t } = useTranslation()
  const ctx = useContext(AdminPanelCtx)
  const fetchUserList = ctx.fetchUserList!
  const userListSignal = ctx.userListSignal!
  const filterFormMethods = useForm<FormFields>({ defaultValues })

  useEffect(() => {
    const params = getQuery()
    fetchUserList({ ...params, size: +params.size || 10 }).then((data) => {
      const values: Record<string, unknown> = filterFormMethods.getValues()
      for (let key in data?.params) {
        values[key] = data.params[key]
        filterFormMethods.reset(values)
      }
    })
  }, [])

  return (
    <section className='flex h-full w-full min-w-[960px] flex-col overflow-y-auto pb-[--space-x10]'>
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
                  <BreadcrumbPage>{t('userManagement')}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className='flex items-center gap-[--space-x2]'>
            <h2 className='base-accent-title-2 text-[--foreground-default]'>{t('userManagement')}</h2>
          </div>
        </div>
      </div>

      {/* Content */}
      <div>
        <div className='flex flex-col gap-[--space-x2] py-[--space-x2-5]'>
          <div className='container-fluid flex flex-col gap-[--space-x4] px-[--space-x4] lg:px-[--space-x10]'>
            <FormProvider {...filterFormMethods}>
              <SignalConsumer signal={userListSignal}>
                {({ value: { data: pagedData, isLoading } }) => (
                  <UserManagementDataTable pagedData={pagedData} loading={!!isLoading} />
                )}
              </SignalConsumer>
            </FormProvider>
          </div>
        </div>
      </div>
    </section>
  )
}
