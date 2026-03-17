// CHANGED: Created new AdminLayout component for admin-specific routes
// This layout wraps all admin routes with the main layout structure
import { Outlet } from '@tanstack/react-router'
import { Fragment } from 'react'

export function AdminLayout() {
  return (
    <Fragment>
      <Outlet />
    </Fragment>
  )
}
