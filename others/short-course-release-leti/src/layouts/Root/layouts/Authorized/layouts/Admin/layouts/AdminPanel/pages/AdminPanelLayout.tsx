import { ThemeProvider } from '@context'
import AdminPanelSidebar from '@src/modules/Admin/components/AdminPanel/AdminPanelSidebar'
import { AdminPanelProvider } from '@src/modules/Admin/contexts/AdminPanelCtx'
import { Outlet } from '@tanstack/react-router'

export default function AdminPanelLayout() {
  return (
    <>
      <ThemeProvider>
        <AdminPanelProvider>
          {/* <Header /> */}

          <div className='flex h-full min-w-[1280px] bg-[--background-page-3]'>
            <AdminPanelSidebar />
            <Outlet />
          </div>
        </AdminPanelProvider>
      </ThemeProvider>
    </>
  )
}
