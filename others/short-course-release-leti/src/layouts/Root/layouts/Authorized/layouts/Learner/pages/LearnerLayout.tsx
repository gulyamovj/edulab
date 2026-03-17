// CHANGED: Created new LearnerLayout component for learner-specific routes
// This layout wraps all learner routes with the main layout structure
import { Outlet } from '@tanstack/react-router'
import { Fragment } from 'react'

export function LearnerLayout() {
  return (
    <Fragment>
      <Outlet />
    </Fragment>
  )
}
