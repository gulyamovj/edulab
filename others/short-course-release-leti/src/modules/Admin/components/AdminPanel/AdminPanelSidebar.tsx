import { Link } from '@new_components'
import { ArrowSquareDown, Chart2, User, ArrowLeft2, ArrowRight2 } from 'iconsax-react'
import { cn } from '@src/utils'
import { RootRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { useLocation } from '@tanstack/react-router'
import { useState, useEffect } from 'react'

export default function AdminPanelSidebar() {
  const { t } = useTranslation()
  const pathname = useLocation({
    select: (location) => location.pathname,
  })
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  const mockMenuItems = [
    {
      id: 1,
      title: t('learningAnalytics'),
      icon: <Chart2 variant='Bold' size='24' />,
      url: '/admin/panel/analytics',
    },
    {
      id: 2,
      title: t('userManagement'),
      icon: <User variant='Bold' size='24' />,
      url: '/admin/panel/user-management',
    },
    {
      id: 3,
      title: t('enrollmentRequests'),
      icon: <ArrowSquareDown variant='Bold' size='24' />,
      url: '/admin/panel/enrollment-requests',
    },
    // {
    //   id: 4,
    //   title: 'Courses',
    //   icon: <DocumentText variant='Bold' size='24' />,
    //   url: '/admin/panel/courses',
    // },
    //{
    //  id: 4,
    //  title: 'Payments',
    //  icon: <MoneyTick variant='Bold' size='24' />,
    //  url: '/admin/panel/payments',
    //},
    //{
    //  id: 5,
    //  title: 'Categories',
    //  icon: <Element variant='Bold' size='24' />,
    //  url: '/admin/panel/categories',
    //},
    //{
    //  id: 6,
    //  title: 'Tags',
    //  icon: <Tag variant='Bold' size='24' />,
    //  url: '/admin/panel/tags',
    //},
  ]

  // Автоматически открываем сайдбар на больших экранах
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsSidebarOpen(true)
      }
    }

    // Проверяем при монтировании
    handleResize()

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <>
      {/* Sidebar */}
      <div
        className={cn(
          'sidebar relative flex h-full shrink-0 flex-col border-r border-[--border-muted] transition-all duration-300',
          isSidebarOpen ? 'w-[--sidebar-width]' : 'w-0',
        )}
      >
        <div className='sidebar__wrapper sticky top-[--header-height] z-10 h-[calc(100vh-var(--header-height))]'>
          {/* Top */}
          <div className='flex h-full w-full flex-col overflow-hidden'>
            {/* Title */}
            <div
              className={cn(
                'flex shrink-0 items-center justify-between border-b border-[--border-muted] p-0 transition-opacity',
                isSidebarOpen ? 'opacity-100' : 'opacity-0 lg:opacity-100',
              )}
            >
              {/* Left */}
              <div className='flex h-[72px] flex-col justify-center gap-[--space-x2] pl-[--space-x8]'>
                {isSidebarOpen && <h2 className='base-title-1 text-[--foreground-default]'>{t('adminPanel')}</h2>}
              </div>
              {/* Right */}
              <div className='gap-[--space-x2] p-[--space-x5]'>
                {/* <ButtonIcon icon={<ChevronLeft />} size='md' className='rounded-full' variant='primary-surface' /> */}
              </div>
            </div>

            {/* Nav - Scrollable */}
            <nav className='flex flex-1 flex-col gap-[--space-1] py-[--space-x4]'>
              {mockMenuItems.map((item) => (
                <Link
                  key={item.id}
                  to={item.url as RootRoute['_path']}
                  className={cn(
                    'flex shrink-0 items-center gap-[--space-x2] p-[--space-x2] text-[--foreground-default] transition-colors hover:bg-[--accent-container-soft]',
                    isSidebarOpen ? 'pl-[--space-x8]' : 'justify-center pl-[--space-x2]',
                    item.url === pathname
                      ? '-mr-px border-r-2 border-[--accent-default] bg-[--accent-container-soft] text-[--accent-default]'
                      : '',
                  )}
                  title={!isSidebarOpen ? item.title : undefined}
                >
                  {item.icon}
                  {isSidebarOpen && <span className='base-title-3'>{item.title}</span>}
                </Link>
              ))}
            </nav>
            {/* <div className='mt-auto p-5'>test</div> */}
          </div>
        </div>
      </div>

      {/* Vertical Toggle Line */}
      <div className='relative flex h-full shrink-0 items-center lg:hidden'>
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className='absolute left-1/2 top-1/2 z-30 flex h-12 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-md border border-[--border-muted] bg-[--background-surface-1] text-[--foreground-default] shadow-sm transition-colors'
          aria-label={isSidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
        >
          {isSidebarOpen ? <ArrowLeft2 size='16' variant='Bold' /> : <ArrowRight2 size='16' variant='Bold' />}
        </button>
      </div>
    </>
  )
}
