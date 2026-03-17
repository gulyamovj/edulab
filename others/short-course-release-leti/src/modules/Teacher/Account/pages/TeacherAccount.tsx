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
import { MedalStar, Setting3, ShieldSecurity, User } from 'iconsax-react'
import { useTranslation } from 'react-i18next'
import { ProfileTab, AppearanceTab, CertificatesTab, PrivacySettingsTab } from '../components/tabs'

enum TabType {
  PROFILE = 'PROFILE',
  PRIVACY = 'PRIVACY',
  CERTIFICATES = 'CERTIFICATES',
  APPEARANCE = 'APPEARANCE',
}

export function TeacherAccount() {
  const { t } = useTranslation()

  const tabConfig: TabsGroupConfig<TabType> = {
    [TabType.PROFILE]: {
      title: t('myProfile'),
      icon: <User variant='Bold' />,
      component: ProfileTab,
    },
    [TabType.PRIVACY]: {
      title: t('privacySettings'),
      icon: <ShieldSecurity variant='Bold' />,
      component: PrivacySettingsTab,
    },
    [TabType.CERTIFICATES]: {
      title: t('certificates'),
      icon: <MedalStar variant='Bold' />,
      component: CertificatesTab,
    },
    [TabType.APPEARANCE]: {
      title: t('appearance'),
      icon: <Setting3 variant='Bold' />,
      component: AppearanceTab,
    },
  }

  return (
    <section className='min-h-full bg-[--background-page-3] pb-[--space-x8] pt-[--space-x4]'>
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
                  <BreadcrumbPage>{t('account')}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className='flex flex-col'>
            <h1 className='base-title-1 text-[--foreground-default]'>{t('account')}</h1>
          </div>

          <div className='tabs'>
            <TabsGroup config={tabConfig} defaultValue={TabType.PROFILE} />
          </div>
        </div>
      </div>
    </section>
  )
}
