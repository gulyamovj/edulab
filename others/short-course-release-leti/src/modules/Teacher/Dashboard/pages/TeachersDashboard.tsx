import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  TabsGroup,
  TabsGroupConfig,
} from '@new_components'
import { Book, MessageText, Notification, User } from 'iconsax-react'
import { useTranslation } from 'react-i18next'
import { ChatsTab, CoursesTab, NotificationsTab, StudentsTab } from '@/modules/Teacher/Dashboard/components/tabs'

enum TabType {
  COURSES = 'COURSES',
  CHATS = 'CHATS',
  STUDENTS = 'STUDENTS',
  NOTIFICATIONS = 'NOTIFICATIONS',
}

export function TeachersDashboard() {
  const { t } = useTranslation()

  const tabConfig: TabsGroupConfig<TabType> = {
    [TabType.COURSES]: {
      title: t('courses'),
      icon: <Book variant='Bold' />,
      component: CoursesTab,
    },
    [TabType.CHATS]: {
      title: t('chats'),
      icon: <MessageText variant='Bold' />,
      component: ChatsTab,
    },
    [TabType.STUDENTS]: {
      title: t('students'),
      icon: <User variant='Bold' />,
      component: StudentsTab,
    },
    [TabType.NOTIFICATIONS]: {
      title: t('notifications'),
      icon: <Notification variant='Bold' />,
      component: NotificationsTab,
    },
  }

  return (
    <div className='h-full bg-[--background-page-3]'>
      <div className='page__title py-[--space-x4]'>
        <div className='container-1200'>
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

            <h1 className='base-accent-title-1 text-[--foreground-default]'>{t('teaching')}</h1>
          </div>
        </div>
      </div>

      <div className='page__component pb-[--space-x10] pt-[--space-x4]'>
        <div className='container-1200'>
          <div className='tabs'>
            <TabsGroup config={tabConfig} defaultValue={TabType.COURSES} />
          </div>
        </div>
      </div>
    </div>
  )
}
