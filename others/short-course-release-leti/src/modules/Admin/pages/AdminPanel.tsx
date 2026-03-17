import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from '@new_components'
import { useTranslation } from 'react-i18next'
import LearningAnalytics from '../panels/Analytics/components/LearningAnalytics'
import UserManagement from '../panels/UserManagement/components/UserManagement'
// import { getRouteApi } from '@tanstack/react-router'
import { AdminPanelProvider } from '../contexts/AdminPanelCtx'

export type TAB = 'analytics' | 'user-management'

// const route = getRouteApi('/mainLayout/admin/panel')

export function AdminPanel() {
  const { t } = useTranslation()
  // const { tab } = route.useSearch()
  // const navigate = route.useNavigate()

  const handleTabChange = () => {
    // navigate({
    //   search: () => {
    //     return {
    //       tab,
    //     }
    //   },
    // })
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
                  <BreadcrumbPage>{t('adminPanel')}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
          <div className='tabs'>
            <AdminPanelProvider>
              <Tabs defaultValue='analytics' onValueChange={handleTabChange}>
                <TabsList block>
                  <TabsTrigger value='analytics'>{t('learningAnalytics')}</TabsTrigger>
                  <TabsTrigger value='user-management'>{t('userManagement')}</TabsTrigger>
                </TabsList>
                <TabsContent className='pt-[--space-x6]' value='analytics'>
                  <LearningAnalytics />
                </TabsContent>
                <TabsContent className='pt-[--space-x6]' value='user-management'>
                  <UserManagement />
                </TabsContent>
              </Tabs>
            </AdminPanelProvider>
          </div>
        </div>
      </div>
    </section>
  )
}
