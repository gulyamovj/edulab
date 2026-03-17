import { ThemeProvider } from '@context'
import ResetPasswordProvider from '@src/context/ResetPasswordContext'
import { LoginHeader } from '@src/new_components'
import { Outlet } from '@tanstack/react-router'

export function SignUpLayout() {
  return (
    <>
      <ThemeProvider>
        <ResetPasswordProvider>
          <LoginHeader />
          <main className='flex h-full w-full flex-col items-center bg-[--background-page-2]'>
            <Outlet />
          </main>
        </ResetPasswordProvider>
      </ThemeProvider>
    </>
  )
}
