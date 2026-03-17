import { Outlet } from '@tanstack/react-router'
import { Fragment } from 'react'
import { Footer, Header } from '@new_components'
import { useLayoutStore } from '@stores'

export function MainLayout() {
  const showFooter = useLayoutStore((state) => state.footer)

  return (
    <Fragment>
      <Header />
      <main>
        <Outlet />
      </main>
      {showFooter ? <Footer /> : null}
    </Fragment>
  )
}
