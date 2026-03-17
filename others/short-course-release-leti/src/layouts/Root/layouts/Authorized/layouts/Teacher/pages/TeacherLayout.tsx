// CHANGED: Created new TeacherLayout component for teacher-specific routes
// This layout wraps all teacher routes with the main layout structure
import { Outlet } from '@tanstack/react-router'
import { Fragment } from 'react'

export function TeacherLayout() {
  return (
    <Fragment>
      <Outlet />
    </Fragment>
  )
}
