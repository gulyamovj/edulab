// CHANGED: Created new AuthorizedLayout component for authenticated routes
// This layout wraps all authenticated routes (Teacher, Learner, Admin)
import { AuthorizedHeader, Footer } from '@/new_components'
import { useLayoutStore } from '@/stores'
import { Outlet } from '@tanstack/react-router'
import { Fragment } from 'react'

export const AuthorizedLayout = () => {
  const showFooter = useLayoutStore((state) => state.footer)

  return (
    <Fragment>
      <AuthorizedHeader />
      <main>
        <Outlet />
      </main>
      {showFooter ? <Footer /> : null}
    </Fragment>
  )
}
