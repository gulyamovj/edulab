import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@src/new_components'
import { useTranslation } from 'react-i18next'

export default function AdminPanelCategories() {
  const { t } = useTranslation()

  return (
    <section className='flex h-full w-full flex-col pb-[--space-x10]'>
      {/* Page title */}
      <div className='flex w-full flex-col gap-[--space-x1] py-[--space-x4]'>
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
                  <BreadcrumbPage>{t('categories')}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className='flex items-center gap-[--space-x2]'>
            <h2 className='base-accent-title-2 text-[--foreground-default]'>{t('categories')}</h2>
          </div>
        </div>
      </div>

      {/* Content */}
      <div>
        <div className='flex flex-col gap-[--space-x2] py-[--space-x2-5]'>
          <div className='container-fluid flex flex-col items-center gap-[--space-x4] px-[--space-x10]'>
            <h2 className='base-title-2 text-[--foreground-default]'>No content</h2>
            {/* <FormProvider {...filterFormMethods}>
              <SignalConsumer signal={userListSignal}>
                {({ value: { data: pagedData, isLoading } }) => (
                  <DataTable pagedData={pagedData} loading={!!isLoading} />
                )}
              </SignalConsumer>
            </FormProvider> */}
          </div>
        </div>
      </div>
    </section>
  )
}
