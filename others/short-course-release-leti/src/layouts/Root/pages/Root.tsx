import { ThemeProvider } from '@context'
import { Outlet } from '@tanstack/react-router'

export function Root() {
  return (
    <>
      <ThemeProvider>
        <Outlet />
        {/*<TanStackRouterDevtools position='bottom-right' />*/}
      </ThemeProvider>
    </>
  )
}
